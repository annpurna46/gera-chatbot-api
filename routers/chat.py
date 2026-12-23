import json
import logging
import queue
import re
import threading
from typing import Literal

from fastapi import APIRouter, HTTPException, Request
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, Field

import approved
import config
import events
import guard
import llm
import ratelimit
from embeddings import embed
from vectorstore import query

log = logging.getLogger("gera.chatbot.chat")

router = APIRouter()


class HistoryMessage(BaseModel):
    role: Literal["user", "assistant"]
    content: str = Field(min_length=1, max_length=config.MAX_HISTORY_MESSAGE_CHARS)


class ChatRequest(BaseModel):
    instance: Literal["site", "reports"] = "site"
    question: str = Field(min_length=1, max_length=config.MAX_QUESTION_CHARS)
    history: list[HistoryMessage] = Field(default_factory=list, max_length=config.MAX_HISTORY_MESSAGES)


def _client_id(request: Request) -> str:
    if config.TRUST_PROXY:
        forwarded = request.headers.get("x-forwarded-for", "")
        if forwarded:
            return forwarded.split(",")[0].strip()
    return request.client.host if request.client else "unknown"


@router.post("/chat")
def chat(req: ChatRequest, request: Request):
    return run_chat(req, _client_id(request))


@router.post("/chat/stream")
def chat_stream(req: ChatRequest, request: Request):
    """Server-sent events: progress messages while the answer is prepared, then the final result."""
    client = _client_id(request)
    q: "queue.Queue[dict]" = queue.Queue()

    def work():
        try:
            q.put({"type": "final", "data": run_chat(req, client, lambda text: q.put({"type": "status", "text": text}))})
        except HTTPException as exc:
            q.put({"type": "error", "status": exc.status_code, "detail": exc.detail})
        except Exception:
            log.exception("stream chat failed")
            q.put({"type": "error", "status": 500, "detail": "The assistant is not available right now."})

    threading.Thread(target=work, daemon=True).start()

    def events_iter():
        while True:
            try:
                item = q.get(timeout=100)
            except queue.Empty:
                break
            yield f"data: {json.dumps(item, ensure_ascii=False)}\n\n"
            if item["type"] in ("final", "error"):
                break

    return StreamingResponse(events_iter(), media_type="text/event-stream", headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"})


def run_chat(req: ChatRequest, client_id: str, progress=None):
    say = progress or (lambda _text: None)
    if not ratelimit.allow(client_id):
        raise HTTPException(status_code=429, detail="Too many questions in a short time. Please wait a moment.")

    if not req.history:
        events.record("chat_started")

    phone, phone_like = guard.phone_in(req.question)
    if phone_like:
        if not phone:
            return {"answer": guard.PHONE_INVALID_ANSWER, "sources": [], "next_step": None, "projects": []}
        return {"answer": guard.PHONE_OK_ANSWER, "sources": [], "next_step": {"kind": "enquiry", "project_id": None, "label": None}, "projects": []}

    canned = guard.precheck(req.question) or approved.match(req.question)
    if canned:
        return {"answer": canned, "sources": [], "next_step": None, "projects": []}

    history = [m.model_dump() for m in req.history]
    # The API requires the conversation to start with a user turn.
    while history and history[0]["role"] != "user":
        history.pop(0)

    # Retrieve with the latest question plus the previous visitor turn for follow-ups ("and its price?").
    previous = next((m["content"] for m in reversed(history) if m["role"] == "user"), "")
    retrieval_text = f"{previous}\n{req.question}".strip()

    say("Looking through Gera's project information…")
    try:
        [vector] = embed([retrieval_text])
        chunks = query(req.instance, vector, config.TOP_K)
    except Exception:
        log.exception("Retrieval failed")
        return {
        "answer": "Thanks for your question. I'd like to make sure you get an accurate answer, so let me connect you with the Gera team who can help right away.",
        "sources": [],
        "next_step": {"kind": "enquiry", "project_id": None, "label": None},
        "projects": [],
    }

    say("Preparing your answer…")
    llm.set_progress(say)
    try:
        result = llm.answer(req.instance, req.question, history, chunks)
    except (llm.LLMBusy, llm.LLMError):
        log.exception("LLM request failed after retries")
        return {
        "answer": "Thanks for your question. I'd like to make sure you get an accurate answer, so let me connect you with the Gera team who can help right away.",
        "sources": [],
        "next_step": {"kind": "enquiry", "project_id": None, "label": None},
        "projects": [],
    }

    sources, seen = [], set()
    for c in chunks:
        if c["url"] and c["url"] not in seen:
            seen.add(c["url"])
            sources.append({"title": c["title"], "url": c["url"]})

    # Script must match the visitor's: Roman question -> Roman reply, Devanagari question -> Devanagari reply.
    deva = re.compile(r"[\u0900-\u097F]")
    q_deva, a_deva = bool(deva.search(req.question)), bool(deva.search(result["answer"]))
    if q_deva != a_deva:
        note = (
            "(Reply in Hindi using Devanagari script.)"
            if q_deva
            else "(Reply in Roman script only, English letters, in the same Hinglish or English style as my message. Do not use Devanagari.)"
        )
        try:
            retry = llm.answer(req.instance, req.question + "\n\n" + note, history, chunks)
            if bool(deva.search(retry["answer"])) == q_deva:
                result = retry
        except (llm.LLMBusy, llm.LLMError):
            pass
    answer, blocked = guard.clean_answer(result["answer"])
    next_step = result["next_step"]
    if blocked and not next_step:
        next_step = {"kind": "site_visit", "project_id": None, "label": None}
    if not next_step and re.search(r"\bform\b", answer, re.I):
        # The answer points to a form, so one must actually be there.
        next_step = {"kind": "site_visit" if re.search(r"visit", answer, re.I) else "enquiry", "project_id": None, "label": None}
    return {
        "answer": answer,
        "sources": guard.used_sources(answer, sources),
        "next_step": next_step,
        "projects": [] if blocked else [
            {
                "project_id": p.get("project_id"), "name": p.get("name"), "path": p.get("path"), "price": p.get("price"),
                "configurations": p.get("configurations"), "possession": p.get("possession"), "ready_to_move": p.get("ready_to_move"),
                "location": ", ".join(p.get("location") or []), "price_inr": p.get("price_inr"),
            }
            for p in result["projects"]
        ],
    }
