"""Approved answers for sensitive topics. DEMO WORDING: replace with Gera-approved text before launch."""
import re

_ITEMS = [
    (re.compile(r"\brera\b", re.I),
     "Every Gera project's RERA registration number is shown on its project page and can be verified on the MahaRERA website (maharera.maharashtra.gov.in). "
     "I don't quote RERA numbers myself so that you always see the official one."),
    (re.compile(r"(warrant(y|ies)|defect liability|structural)", re.I),
     "Gera provides a warranty on its homes. The exact terms and duration are set out on the Gera Advantage page and in the agreement for each project, "
     "so please check those or ask the team to share them with you in writing."),
    (re.compile(r"(possession|handover|hand over|ready date|completion date)", re.I),
     "Possession timelines are listed on each project page and the Gera team confirms the current date for the unit you choose. "
     "Tell me which project you are looking at and I will share the listed possession date."),
]


def match(question: str) -> str | None:
    # Only for general questions; a named project goes to the model so it can quote the listed date.
    if re.search(r"(island|world|song|emerald|greensville|park view|commerzone)", question, re.I):
        return None
    for rx, text in _ITEMS:
        if rx.search(question):
            return text
    return None
