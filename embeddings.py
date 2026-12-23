"""Local embedding model wrapper: jina-embeddings-v2-base-en, loaded once."""
import threading
from functools import lru_cache

import os

MODEL_NAME = "jinaai/jina-embeddings-v2-base-en"
BATCH_SIZE = 32
_load_lock = threading.Lock()  # concurrent first loads (two reindexes) corrupt the model


@lru_cache(maxsize=1)
def _model():
    from sentence_transformers import SentenceTransformer

    return SentenceTransformer(MODEL_NAME, trust_remote_code=True)


def embed(texts: list[str]) -> list[list[float]]:
    if not texts:
        return []
    if os.environ.get("CHATBOT_EMBEDDINGS", "jina") == "onnx":
        # Light option for small hosts (Render): chromadb's bundled ONNX MiniLM, no torch needed.
        with _load_lock:
            fn = _onnx()
        return [list(map(float, v)) for v in fn(texts)]
    with _load_lock:
        model = _model()
    return model.encode(texts, batch_size=BATCH_SIZE, show_progress_bar=False, normalize_embeddings=True).tolist()


@lru_cache(maxsize=1)
def _onnx():
    from chromadb.utils.embedding_functions import ONNXMiniLM_L6_V2

    return ONNXMiniLM_L6_V2()
