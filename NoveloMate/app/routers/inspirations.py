from fastapi import APIRouter
from app.db import inspirations
from app.embedder import embed_texts
from app.main import faiss_index

router = APIRouter()

@router.post("/add")
async def add_inspiration(payload: dict):
    res = await inspirations.insert_one(payload)
    new_id = str(res.inserted_id)
    vec = embed_texts([payload.get("content", "")])
    faiss_index.add(vec, [new_id])
    return {"status": "ok", "id": new_id}
