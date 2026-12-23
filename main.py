import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

import config
import indexer
import vectorstore
from routers import chat, lead, reindex, status, tools

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(name)s: %(message)s")


@asynccontextmanager
async def lifespan(_app: FastAPI):
    # First boot: build any empty index straight away instead of waiting for a CMS edit.
    if config.GERA_API_KEY or config.DEMO_DATA:
        empty = [i for i in config.INSTANCES if vectorstore.chunk_count(i) == 0]
        if empty:
            indexer.request_reindex(empty, delay=0)
    yield


app = FastAPI(title="Gera Assistant", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=config.ALLOWED_ORIGINS,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type", "X-Admin-Secret"],
)

app.include_router(chat.router)
app.include_router(lead.router)
app.include_router(tools.router)
app.include_router(reindex.router)
app.include_router(status.router)
