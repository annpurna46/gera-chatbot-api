import logging
from typing import Literal

from fastapi import APIRouter, HTTPException, Request
from pydantic import BaseModel, Field

import config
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
    if not ratelimit.allow(_client_id(request)):
        raise HTTPException(status_code=429, detail="Too many questions in a short time. Please wait a moment.")

    history = [m.model_dump() for m in req.history]
    # The API requires the conversation to start with a user turn.
    while history and history[0]["role"] != "user":
        history.pop(0)

    # Retrieve with the latest question plus the previous visitor turn for follow-ups ("and its price?").
    previous = next((m["content"] for m in reversed(history) if m["role"] == "user"), "")
    retrieval_text = f"{previous}\n{req.question}".strip()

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

    return {
        "answer": result["answer"],
        "sources": sources[:4],
        "next_step": result["next_step"],
        "projects": [
            {"project_id": p.get("project_id"), "name": p.get("name"), "path": p.get("path"), "price": p.get("price")}
            for p in result["projects"]
        ],
    }
