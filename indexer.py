"""Build the vector index for an instance from the CMS knowledge export.

WordPress pings POST /reindex whenever relevant content changes; bursts of
edits are debounced so one save session triggers one rebuild.
"""
import logging
import threading
from datetime import datetime, timezone

import config
import state
import vectorstore
from chunker import chunk_document
from embeddings import embed
from wp_source import fetch_documents

log = logging.getLogger("gera.chatbot.indexer")

_build_locks = {instance: threading.Lock() for instance in config.INSTANCES}
_timers: dict[str, threading.Timer] = {}
_timers_lock = threading.Lock()


def reindex(instance: str) -> None:
    """Fetch, chunk, embed and swap in a fresh index. Serialised per instance."""
    with _build_locks[instance]:
        state.update(instance, in_progress=True, error=None)
        try:
            documents = fetch_documents(instance)
            chunks = [chunk for doc in documents for chunk in chunk_document(doc)]
            vectors = embed([c["text"] for c in chunks])
            vectorstore.rebuild(instance, chunks, vectors)
            state.update(
                instance,
                in_progress=False,
                documents=len(documents),
                last_indexed_at=datetime.now(timezone.utc).isoformat(),
            )
            log.info("Indexed %s: %d documents, %d chunks", instance, len(documents), len(chunks))
        except Exception as exc:  # Keep the previous index live on any failure.
            log.exception("Reindex of %s failed", instance)
            state.update(instance, in_progress=False, error=str(exc) or repr(exc))


def request_reindex(instances: list[str], delay: float | None = None) -> None:
    """Schedule a rebuild, restarting the debounce window if one is pending."""
    wait = config.REINDEX_DEBOUNCE_SECONDS if delay is None else delay
    with _timers_lock:
        for instance in instances:
            if instance not in config.INSTANCES:
                continue
            pending = _timers.get(instance)
            if pending:
                pending.cancel()
            timer = threading.Timer(wait, reindex, args=(instance,))
            timer.daemon = True
            _timers[instance] = timer
            timer.start()
