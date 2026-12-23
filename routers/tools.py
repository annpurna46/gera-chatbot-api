import hmac
import logging

from fastapi import APIRouter, Header, HTTPException, Request
from pydantic import BaseModel, Field

import config
import estimate
import events
import guard
import otp
import ratelimit
import slots

log = logging.getLogger("gera.chatbot.tools")
router = APIRouter()


def _client(request: Request) -> str:
    return request.client.host if request.client else "unknown"


class PhoneBody(BaseModel):
    phone: str = Field(min_length=1, max_length=20)


class VerifyBody(PhoneBody):
    code: str = Field(min_length=4, max_length=8)


@router.post("/otp/send")
def otp_send(body: PhoneBody, request: Request):
    if not ratelimit.allow("otp:" + _client(request)):
        raise HTTPException(status_code=429, detail="Too many attempts. Please wait a moment.")
    phone = guard.normalise_phone(body.phone)
    if not phone:
        raise HTTPException(status_code=422, detail=guard.PHONE_INVALID_ANSWER)
    try:
        extra = otp.send(phone)
    except ValueError as exc:
        raise HTTPException(status_code=429, detail=str(exc))
    except Exception:
        log.exception("OTP delivery failed")
        raise HTTPException(status_code=502, detail="We couldn't send the code just now. Please try again in a moment.")
    return {"ok": True, **extra}


@router.post("/otp/verify")
def otp_verify(body: VerifyBody, request: Request):
    if not ratelimit.allow("otpv:" + _client(request)):
        raise HTTPException(status_code=429, detail="Too many attempts. Please wait a moment.")
    phone = guard.normalise_phone(body.phone)
    token = otp.verify(phone, body.code) if phone else None
    if not token:
        raise HTTPException(status_code=422, detail="That code is not correct or has expired.")
    events.record("number_verified")
    return {"ok": True, "token": token}


@router.get("/slots")
def get_slots():
    return {"slots": slots.available()}


@router.get("/estimate")
def get_estimate(price: float, ready: bool = False, down: float = 20, rate: float = 8.5, years: int = 20):
    if not (100_000 <= price <= 1_000_000_000) or not (0 <= down <= 90) or not (1 <= rate <= 20) or not (1 <= years <= 30):
        raise HTTPException(status_code=422, detail="Those values are out of range.")
    return estimate.compute(price, ready, down, rate, years)


class EventBody(BaseModel):
    step: str = Field(max_length=30)


@router.post("/events")
def post_event(body: EventBody, request: Request):
    if body.step in ("chat_started", "need_captured") and ratelimit.allow("ev:" + _client(request)):
        events.record(body.step)
    return {"ok": True}


def _admin(secret: str) -> None:
    if not config.ADMIN_SECRET or not hmac.compare_digest(secret, config.ADMIN_SECRET):
        raise HTTPException(status_code=401, detail="Unauthorized")


@router.get("/metrics")
def metrics(x_admin_secret: str = Header(default="")):
    _admin(x_admin_secret)
    return events.funnel()


class AttendedBody(BaseModel):
    booking_id: str = Field(max_length=20)


@router.post("/attended")
def attended(body: AttendedBody, x_admin_secret: str = Header(default="")):
    _admin(x_admin_secret)
    events.record("visit_attended", booking_id=body.booking_id)
    return {"ok": True}
