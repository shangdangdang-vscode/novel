from fastapi import FastAPI
from app.routers import inspirations, search
from app.faiss_utils import FaissIndex

app = FastAPI(title="NoveloMate AI Backend")

DIM = 768
faiss_index = FaissIndex(dim=DIM)
loaded = faiss_index.load()
if not loaded:
    faiss_index.create_index()

app.include_router(inspirations.router, prefix="/api/inspiration")
app.include_router(search.router, prefix="/api/search")

@app.on_event("shutdown")
def shutdown_event():
    faiss_index.save()
