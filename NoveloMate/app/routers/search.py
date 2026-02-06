from fastapi import APIRouter
from app.embedder import embed_texts
from app.main import faiss_index
from app.db import inspirations
from bson import ObjectId

router = APIRouter()

@router.post("/semantic")
async def semantic_search(payload: dict):
    query = payload.get("query", "")
    k = payload.get("k", 5)
    qvec = embed_texts([query])
    results = faiss_index.search(qvec, k=k)
    docs = []
    for r in results:
        doc = await inspirations.find_one({"_id": ObjectId(r["doc_id"])})
        if doc:
            docs.append({
                "id": str(doc["_id"]),
                "title": doc.get("title"),
                "content": doc.get("content"),
                "score": r["score"]
            })
    return {"results": docs}
