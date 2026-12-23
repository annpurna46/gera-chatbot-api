"""ChromaDB storage: one collection per assistant instance (site, reports).

Rebuilds write to a fresh build collection and swap it in only when complete,
so the live assistant never answers from a half-built or empty index.
"""
import time
import os
from pathlib import Path

import chromadb

# Outside backend/ so `uvicorn --reload` does not restart on index writes.
# A separate folder per embedding model: their vector sizes differ and cannot share a collection.
DATA_DIR = Path(__file__).resolve().parent.parent / ("chroma_data_onnx" if os.environ.get("CHATBOT_EMBEDDINGS") == "onnx" else "chroma_data")

_client = chromadb.PersistentClient(path=str(DATA_DIR))


def _name(instance: str) -> str:
    return f"gera_{instance}"


def _live(instance: str):
    return _client.get_or_create_collection(_name(instance), metadata={"hnsw:space": "cosine"})


def chunk_count(instance: str) -> int:
    return _live(instance).count()


def rebuild(instance: str, chunks: list[dict], embeddings: list[list[float]]) -> int:
    """Replace an instance's index atomically from the caller's point of view."""
    build_name = f"{_name(instance)}_build_{int(time.time())}"
    build = _client.create_collection(build_name, metadata={"hnsw:space": "cosine"})
    try:
        if chunks:
            build.add(
                ids=[f"{c['doc_id']}#{i}" for i, c in enumerate(chunks)],
                embeddings=embeddings,
                documents=[c["text"] for c in chunks],
                metadatas=[{"doc_id": c["doc_id"], "type": c["type"], "title": c["title"], "url": c["url"]} for c in chunks],
            )
        try:
            _client.delete_collection(_name(instance))
        except Exception:
            pass  # No live collection yet.
        build.modify(name=_name(instance))
    except Exception:
        try:
            _client.delete_collection(build_name)
        except Exception:
            pass
        raise
    return len(chunks)


def query(instance: str, embedding: list[float], top_k: int) -> list[dict]:
    collection = _live(instance)
    count = collection.count()
    if count == 0:
        return []
    result = collection.query(query_embeddings=[embedding], n_results=min(top_k, count))
    return [
        {"text": doc, "title": meta.get("title", ""), "url": meta.get("url", ""), "type": meta.get("type", "")}
        for doc, meta in zip(result["documents"][0], result["metadatas"][0])
    ]
