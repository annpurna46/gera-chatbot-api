"""Per-client sliding-window rate limit (in-process; one backend instance)."""
import time
from collections import defaultdict, deque
from threading import Lock

import config

_hits: dict[str, deque] = defaultdict(deque)
_lock = Lock()


def allow(client_id: str) -> bool:
    now = time.monotonic()
    with _lock:
        window = _hits[client_id]
        while window and now - window[0] > 60:
            window.popleft()
        if len(window) >= config.RATE_LIMIT_PER_MINUTE:
            return False
        window.append(now)
        if len(_hits) > 10000:  # Drop idle clients so memory stays bounded.
            for key in [k for k, v in _hits.items() if not v or now - v[-1] > 60]:
                del _hits[key]
        return True
