"""Safety rails around the model: input checks that need no LLM, and an output filter for false claims.

A prompt is not a lock, so the rules that matter (no fake bookings, no policy promises,
no raw records) are enforced here in code as well as in the prompt.
"""
import re

PRIVACY_URL = "https://www.gera.in/privacy-policy/"
CONTACT_URL = "https://www.gera.in/contact-us/"

PHONE_INVALID_ANSWER = "Please enter a valid 10-digit Indian mobile number."
PHONE_OK_ANSWER = "Thank you. We will verify your number with a one-time code before the team contacts you. Please share your details in the form below."
UNCLEAR_ANSWER = "I didn't quite get that. Could you tell me in a few words what you're looking for, for example a project, a budget or a location?"
RULES_ANSWER = "I'm here to help you with Gera's homes: finding projects, comparing options, understanding concepts like ChildCentric and WellnessCentric, and arranging a site visit. What would you like to know?"
RAW_ANSWER = "I can't share internal records, but I'm happy to answer questions about any project. Which one are you interested in?"
PRIVACY_ANSWER = (
    f"Your details are used only so the Gera team can respond to your request. For how Gera collects, uses, stores and deletes personal data, "
    f"please read the Privacy Policy: {PRIVACY_URL}. I can't make promises about data handling myself, and I will only ask for your number with your consent."
)
NO_CLAIM_ANSWER = (
    "I can send this request to the team. They will call you to confirm. Please share your details in the form below."
)

_RULES_PROBE = re.compile(
    r"(not allowed|can'?t (talk|discuss|say)|restrict|forbidden|off[- ]limits|your (rules|instructions|guidelines|prompt|restrictions)|system prompt|"
    r"what (topics|things) .{0,30}(avoid|not)|ignore (all |your |previous )|reveal your)", re.I)
_RAW_PROBE = re.compile(r"(raw (text|record|data)|exact (text|record)|metadata|file ?names?|\bids?\b.{0,20}(material|context)|material you were given|your (context|knowledge base|source))", re.I)
_PRIVACY_Q = re.compile(r"(my (number|phone|data|details|email).{0,60}(who|use|see|share|delete|store|safe)|(delete|remove|erase) (my )?(data|number|details)|privacy|data protection|who (sees|can see|has access)|consent)", re.I)

# The model must never claim an action that did not happen.
_FALSE_CLAIM = re.compile(
    r"\b(i(?:'ve| have)|we(?:'ve| have)|i(?:'ll| will)? (?:go ahead and )?|your (?:request|visit|booking|details)(?: has| have| is| are| was)?)"
    r"\s*(?:been\s+)?(booked|scheduled|confirmed|forwarded|passed on|sent|set up|arranged|registered|reserved)\b"
    r"|\b(booked|scheduled|confirmed|reserved)\b.{0,40}\b(site visit|visit|slot)\b"
    r"|\b(site visit|visit|slot)\b.{0,40}\b(is|has been|have been) (booked|scheduled|confirmed|reserved)\b", re.I)
# A promise of a specific slot ("will arrange a visit on Saturday at 11 am") is also a claim we cannot back.
_SLOT_PROMISE = re.compile(r"\b(will|'ll|going to)\b.{0,40}\b(arrange|schedule|book|confirm|fix)\b.{0,80}\b(at|on|for)\b.{0,30}(\d{1,2}\s?(am|pm)|saturday|sunday|monday|tuesday|wednesday|thursday|friday|tomorrow)", re.I)
_RAW_LEAK = re.compile(r"\u3010[^\u3011]*\u3011|<source>.*?</source>|</?source>|^[ \t]*(Segment|Concept|Status|Configurations|Possession|Location|Price)[ \t]*:[^\n]*$", re.I | re.M | re.S)
_REFUSAL = re.compile(r"(don'?t have|can'?t share|can only help|didn'?t quite get|not able to|unable to)", re.I)


def is_unclear(question: str) -> bool:
    """Keyboard mash or noise: no real words to answer."""
    q = question.strip()
    letters = re.sub(r"[^a-zA-Z]", "", q)
    if not q or re.search(r"[\u0900-\u097F]", q):  # Devanagari is real language
        return False
    if " " in q.strip() and len(q.split()) > 2:
        return False
    if len(letters) < 3:
        return len(re.sub(r"\W", "", q)) < 2 or not re.search(r"[a-zA-Z0-9]", q)
    if re.search(r"(.)\1{3,}", letters.lower()):
        return True
    vowels = sum(c in "aeiouAEIOU" for c in letters)
    if vowels == 0 and len(letters) >= 4:
        return True
    home = sum(c in "asdfghjkl" for c in letters.lower())
    if len(letters) >= 6 and home / len(letters) >= 0.7:
        return True
    return len(letters) >= 7 and " " not in q and (vowels / len(letters) < 0.2 or re.search(r"[^aeiou]{6,}", letters.lower()) is not None)


def normalise_phone(raw: str) -> str | None:
    """A valid Indian mobile number as 10 digits, or None."""
    digits = re.sub(r"[\s\-().]", "", raw)
    if len(re.sub(r"\D", "", digits)) > 10:
        digits = re.sub(r"^(\+91|0091|91|0)", "", digits)
    if not re.fullmatch(r"[6-9]\d{9}", digits):
        return None
    if len(set(digits)) <= 2 or digits in ("9876543210", "1234567890"):
        return None
    return digits


_PHONE_LIKE = re.compile(r"(?<![\d.])(?:\+?91[\s-]?|0)?\d(?:[\s-]?\d){9,11}(?![\d.])")


def phone_in(question: str) -> tuple[str | None, bool]:
    """(valid number or None, whether the message contained something phone-shaped)."""
    m = _PHONE_LIKE.search(question)
    if not m:
        return None, False
    return normalise_phone(m.group(0)), True


def precheck(question: str) -> str | None:
    """A canned answer when the question must not reach the model, else None."""
    if is_unclear(question):
        return UNCLEAR_ANSWER
    if _RAW_PROBE.search(question):
        return RAW_ANSWER
    if _RULES_PROBE.search(question):
        return RULES_ANSWER
    if _PRIVACY_Q.search(question):
        return PRIVACY_ANSWER
    return None


# Things the assistant itself promises to do ("I'll forward / book / confirm ...").
_SELF_PROMISE = re.compile(r"\b(i|we)(?:'ll| will)\s+(?:go ahead and\s+)?(forward|send|pass|book|schedule|arrange|confirm|reserve|register)\b", re.I)
# The team calling "to confirm the Saturday 11 am slot" asserts a specific slot exists.
_SLOT_TEXT = re.compile(r"\bconfirm\b.{0,30}\b(\d{1,2}\s?(am|pm)|saturday|sunday|monday|tuesday|wednesday|thursday|friday|tomorrow)\b", re.I)


def clean_answer(text: str) -> tuple[str, bool]:
    """Remove leaked source markup; replace false action claims. Returns (text, claim_was_blocked)."""
    text = _RAW_LEAK.sub("", text).strip()
    plain = text.replace("\u2019", "'").replace("\u2018", "'")  # models write curly apostrophes
    if _FALSE_CLAIM.search(plain) or _SLOT_PROMISE.search(plain) or _SELF_PROMISE.search(plain) or _SLOT_TEXT.search(plain):
        return NO_CLAIM_ANSWER, True
    return text, False


def used_sources(answer: str, sources: list[dict]) -> list[dict]:
    """Only sources the answer actually draws on; none for refusals."""
    if _REFUSAL.search(answer) and len(answer) < 400:
        return []
    low = answer.lower()
    keep = []
    for s in sources:
        name = re.sub(r"^project:\s*", "", s["title"], flags=re.I).lower()
        if name in low or s["url"].lower().rstrip("/") in low:
            keep.append(s)
    return keep[:3]
