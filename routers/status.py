from fastapi import APIRouter

import state

router = APIRouter()


@router.get("/status")
def get_status():
    """Index readiness per instance: {site: {ready, chunks, documents, in_progress, last_indexed_at, error}, reports: {...}}."""
    return state.snapshot()
