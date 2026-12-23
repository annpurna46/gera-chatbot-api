"""Split CMS knowledge documents into retrieval chunks.

Documents arrive as plain text built from structured CMS fields, so chunking is
line-based: lines are packed up to CHUNK_CHARS, and every chunk repeats the
document title so it stays meaningful on its own.
"""
import config


def chunk_document(doc: dict) -> list[dict]:
    title = (doc.get("title") or "").strip()
    text = (doc.get("text") or "").strip()
    if not text:
        return []

    header = f"{title}\n" if title else ""
    budget = max(200, config.CHUNK_CHARS - len(header))

    pieces: list[str] = []
    current: list[str] = []
    size = 0
    for line in text.split("\n"):
        line = line.strip()
        if not line:
            continue
        # A single overlong line is split hard so no chunk exceeds the budget.
        while len(line) > budget:
            if current:
                pieces.append("\n".join(current))
                current, size = [], 0
            pieces.append(line[:budget])
            line = line[budget:]
        if size + len(line) + 1 > budget and current:
            pieces.append("\n".join(current))
            current, size = [], 0
        current.append(line)
        size += len(line) + 1
    if current:
        pieces.append("\n".join(current))

    return [
        {
            # Skip the header where the piece already opens with the title (e.g. "Project: X").
            "text": piece if title and title in piece.split("\n", 1)[0] else header + piece,
            "doc_id": str(doc.get("id", "")),
            "type": str(doc.get("type", "")),
            "title": title,
            "url": str(doc.get("url") or ""),
        }
        for piece in pieces
    ]
