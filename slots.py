"""Demo visit slots with real capacity: a slot disappears once it is full. Bookings persist in bookings.jsonl."""
import json
import threading
from datetime import datetime, timedelta, timezone
from pathlib import Path

IST = timezone(timedelta(hours=5, minutes=30))
TIMES = [(11, 0), (14, 0), (17, 0)]
CAPACITY = 2
DAYS = 6
FILE = Path(__file__).resolve().parent / "bookings.jsonl"
_lock = threading.Lock()


def _taken() -> dict[str, int]:
    counts: dict[str, int] = {}
    if FILE.exists():
        for line in FILE.read_text(encoding="utf-8").splitlines():
            try:
                sid = json.loads(line)["slot_id"]
                counts[sid] = counts.get(sid, 0) + 1
            except (ValueError, KeyError):
                continue
    return counts


def _label(dt: datetime) -> str:
    return dt.strftime("%a %d %b, ") + dt.strftime("%I:%M %p").lstrip("0").lower()


def available() -> list[dict]:
    now = datetime.now(IST)
    taken = _taken()
    out = []
    for d in range(1, DAYS + 1):
        day = (now + timedelta(days=d)).date()
        for h, m in TIMES:
            dt = datetime(day.year, day.month, day.day, h, m, tzinfo=IST)
            sid = dt.strftime("%Y%m%d-%H%M")
            left = CAPACITY - taken.get(sid, 0)
            if left > 0:
                out.append({"slot_id": sid, "label": _label(dt), "left": left})
    return out


def book(slot_id: str, record: dict) -> str | None:
    """Reserve one place. Returns the slot label, or None if the slot is unknown or full."""
    with _lock:
        match = next((s for s in available() if s["slot_id"] == slot_id), None)
        if not match:
            return None
        with FILE.open("a", encoding="utf-8") as f:
            f.write(json.dumps({"slot_id": slot_id, **record}, ensure_ascii=False) + "\n")
        return match["label"]
