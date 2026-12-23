"""Lead capture: validates the visitor's details and confirms success only after the record is stored/forwarded."""
import json
import logging
import re
import secrets
import threading
import time
import urllib.error
import urllib.request
from pathlib import Path
from typing import Literal

from fastapi import APIRouter, HTTPException, Request
from pydantic import BaseModel, Field

import config
import events
import otp
import ratelimit
import slots

log = logging.getLogger("gera.chatbot.lead")
router = APIRouter()

LEADS_FILE = Path(__file__).resolve().parent.parent / "leads.jsonl"
_write_lock = threading.Lock()


class Lead(BaseModel):
    kind: Literal["enquiry", "site_visit", "report_download", "support"]
    name: str = Field(min_length=1, max_length=80)
    phone: str = Field(min_length=1, max_length=20)
    email: str = Field(default="", max_length=120)
    project_id: int | None = None
    project_name: str = Field(default="", max_length=120)
    visit_preference: str = Field(default="", max_length=120)
    consent: bool = False
    otp_token: str = Field(default="", max_length=200)
    slot_id: str = Field(default="", max_length=30)
    context: str = Field(default="", max_length=1500)
    instance: Literal["site", "reports"] = "site"


from guard import normalise_phone  # noqa: E402


def _forward(record: dict) -> None:
    """POST to the lead system when one is configured; raises on any failure."""
    req = urllib.request.Request(
        config.LEAD_WEBHOOK_URL,
        data=json.dumps(record).encode(),
        headers={"Content-Type": "application/json", "X-Gera-Key": config.GERA_API_KEY},
    )
    with urllib.request.urlopen(req, timeout=15) as resp:
        if not 200 <= resp.status < 300:
            raise RuntimeError(f"lead system returned {resp.status}")


@router.post("/lead")
def submit_lead(lead: Lead, request: Request):
    client = request.client.host if request.client else "unknown"
    if not ratelimit.allow("lead:" + client):
        raise HTTPException(status_code=429, detail="Too many submissions. Please wait a moment.")
    if not lead.consent:
        raise HTTPException(status_code=422, detail="Please tick the consent box so we can contact you.")
    name = lead.name.strip()
    if len(name) < 2 or not re.search(r"[A-Za-z\u0900-\u097F]{2}", name):
        raise HTTPException(status_code=422, detail="Please enter your name.")
    phone = normalise_phone(lead.phone)
    if not phone:
        raise HTTPException(status_code=422, detail="Please enter a valid 10-digit Indian mobile number.")
    email = lead.email.strip()
    if email and not re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]{2,}", email):
        raise HTTPException(status_code=422, detail="That email address doesn't look right.")

    verified = bool(lead.otp_token) and otp.token_ok(phone, lead.otp_token)
    if config.REQUIRE_OTP and not verified:
        raise HTTPException(status_code=422, detail="Please verify your mobile number with the one-time code first.")

    ref = ("CC-" if lead.kind == "support" else "GL-") + secrets.token_hex(3).upper()
    booking_id = slot_label = None
    if lead.kind == "site_visit":
        if not lead.slot_id:
            raise HTTPException(status_code=422, detail="Please choose a visit slot.")
        booking_id = "BK-" + secrets.token_hex(3).upper()
        slot_label = slots.book(lead.slot_id, {"booking_id": booking_id, "ref": ref, "project": lead.project_name})
        if not slot_label:
            raise HTTPException(status_code=409, detail="That slot has just been taken. Please pick another.")
    record = {
        "ref": ref, "received_at": time.strftime("%Y-%m-%dT%H:%M:%S%z"), "kind": lead.kind, "name": name, "phone": phone, "email": email,
        "project_id": lead.project_id, "project_name": lead.project_name, "visit_preference": lead.visit_preference.strip(),
        "instance": lead.instance, "consent": True, "otp_verified": verified, "booking_id": booking_id, "slot": slot_label,
        "context": lead.context.strip(), "summary": "",
    }
    if lead.context.strip():
        import llm  # local import: keeps the lead module importable without the model client

        record["summary"] = llm.summarize_lead(lead.context)
    try:
        if config.LEAD_WEBHOOK_URL:
            _forward(record)
        else:
            with _write_lock, LEADS_FILE.open("a", encoding="utf-8") as f:
                f.write(json.dumps(record, ensure_ascii=False) + "\n")
    except Exception:
        log.exception("Lead %s could not be stored", ref)
        # Never claim success when the record was not saved.
        raise HTTPException(status_code=502, detail="We couldn't submit your details just now. Please try again in a moment.")
    log.info("Lead %s stored (%s)", ref, lead.kind)
    events.record("visit_booked" if booking_id else "need_captured", ref=ref)
    if lead.kind == "support":
        return {"ok": True, "ref": ref, "ticket": ref}
    return {"ok": True, "ref": ref, "booking_id": booking_id, "slot": slot_label}
