"""Five-step funnel: chats started, needs captured, numbers verified, visits booked, visits attended."""
import json
import threading
import time
from pathlib import Path

FILE = Path(__file__).resolve().parent / "events.jsonl"
STEPS = ("chat_started", "need_captured", "number_verified", "visit_booked", "visit_attended")
_lock = threading.Lock()


def record(step: str, **extra) -> None:
    if step not in STEPS:
        return
    with _lock, FILE.open("a", encoding="utf-8") as f:
        f.write(json.dumps({"t": int(time.time()), "step": step, **extra}) + "\n")


def funnel() -> dict:
    counts = {s: 0 for s in STEPS}
    if FILE.exists():
        for line in FILE.read_text(encoding="utf-8").splitlines():
            try:
                counts[json.loads(line)["step"]] += 1
            except (ValueError, KeyError):
                continue
    return counts
