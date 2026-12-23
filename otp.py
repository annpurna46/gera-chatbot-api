"""One-time codes for phone verification. Delivery goes through CHATBOT_SMS_WEBHOOK_URL; in demo mode without one, the code is returned on screen."""
import hashlib
import hmac
import json
import secrets
import threading
import time
import urllib.request

import config

_codes: dict[str, dict] = {}
_lock = threading.Lock()
_SECRET = (config.ADMIN_SECRET or secrets.token_hex(16)).encode()
TTL = 300


def _h(phone: str, code: str) -> str:
    return hmac.new(_SECRET, f"{phone}:{code}".encode(), hashlib.sha256).hexdigest()


def send(phone: str) -> dict:
    """Create and deliver a code. Returns {"demo_code": ...} only in demo mode with no SMS provider."""
    with _lock:
        prev = _codes.get(phone)
        if prev and time.time() - prev["sent"] < 30:
            raise ValueError("Please wait 30 seconds before asking for another code.")
        code = f"{secrets.randbelow(1_000_000):06d}"
        _codes[phone] = {"hash": _h(phone, code), "exp": time.time() + TTL, "sent": time.time(), "tries": 0}
    if config.SMS_WEBHOOK_URL:
        req = urllib.request.Request(
            config.SMS_WEBHOOK_URL,
            data=json.dumps({"phone": phone, "message": f"Your Gera verification code is {code}. It is valid for 5 minutes."}).encode(),
            headers={"Content-Type": "application/json", "X-Gera-Key": config.GERA_API_KEY},
        )
        urllib.request.urlopen(req, timeout=15).read()
        return {}
    if config.DEMO_DATA:
        return {"demo_code": code}
    raise RuntimeError("SMS delivery is not configured")


def verify(phone: str, code: str) -> str | None:
    """Check a code. Returns a signed token (valid 15 minutes) or None."""
    with _lock:
        rec = _codes.get(phone)
        if not rec or time.time() > rec["exp"] or rec["tries"] >= 5:
            return None
        rec["tries"] += 1
        if not hmac.compare_digest(rec["hash"], _h(phone, code.strip())):
            return None
        del _codes[phone]
    exp = int(time.time()) + 900
    return f"{exp}.{hmac.new(_SECRET, f'{phone}:{exp}'.encode(), hashlib.sha256).hexdigest()}"


def token_ok(phone: str, token: str) -> bool:
    try:
        exp, sig = token.split(".", 1)
        return int(exp) > time.time() and hmac.compare_digest(sig, hmac.new(_SECRET, f"{phone}:{exp}".encode(), hashlib.sha256).hexdigest())
    except (ValueError, AttributeError):
        return False
