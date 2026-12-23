import hmac
from typing import Literal

from fastapi import APIRouter, Header, HTTPException
from pydantic import BaseModel, Field

import config
import indexer

router = APIRouter()


class ReindexRequest(BaseModel):
    instances: list[Literal["site", "reports"]] = Field(default_factory=lambda: list(config.INSTANCES), min_length=1)
    immediate: bool = False


@router.post("/reindex", status_code=202)
def reindex(req: ReindexRequest, x_admin_secret: str = Header(default="")):
    """Called by WordPress (Gera Core) when content changes. Requires X-Admin-Secret."""
    if not config.ADMIN_SECRET or not hmac.compare_digest(x_admin_secret, config.ADMIN_SECRET):
        raise HTTPException(status_code=401, detail="Unauthorized")
    instances = sorted(set(req.instances))
    indexer.request_reindex(instances, delay=0 if req.immediate else None)
    return {"scheduled": instances}
