"""In-process index status per assistant instance. The persisted Chroma count
is the source of truth for readiness, so a restart does not report an empty
index as "not ready" when data already exists."""
from threading import Lock

import config
import vectorstore

_lock = Lock()
_state = {
    instance: {"in_progress": False, "last_indexed_at": None, "documents": 0, "error": None}
    for instance in config.INSTANCES
}


def update(instance: str, **kwargs) -> None:
    with _lock:
        _state[instance].update(kwargs)


def snapshot() -> dict:
    with _lock:
        data = {k: dict(v) for k, v in _state.items()}
    for instance, status in data.items():
        try:
            status["chunks"] = vectorstore.chunk_count(instance)
        except Exception:
            status["chunks"] = 0
        status["ready"] = status["chunks"] > 0
    return data
