import faiss, os, json, numpy as np

INDEX_PATH = "data/faiss_index.idx"
MAPPING_PATH = "data/faiss_mapping.json"

class FaissIndex:
    def __init__(self, dim):
        self.dim = dim
        self.index = None
        self.id_map = []

    def create_index(self):
        self.index = faiss.IndexFlatIP(self.dim)
        self.id_map = []

    def add(self, vectors, ids):
        if self.index is None:
            self.create_index()
        self.index.add(vectors)
        self.id_map.extend(ids)

    def search(self, query_vec, k=5):
        D, I = self.index.search(query_vec, k)
        results = []
        for score, idx in zip(D[0], I[0]):
            if idx < 0: continue
            results.append({"score": float(score), "doc_id": self.id_map[int(idx)]})
        return results

    def save(self):
        os.makedirs(os.path.dirname(INDEX_PATH), exist_ok=True)
        faiss.write_index(self.index, INDEX_PATH)
        with open(MAPPING_PATH, "w") as f:
            json.dump(self.id_map, f)

    def load(self):
        if os.path.exists(INDEX_PATH) and os.path.exists(MAPPING_PATH):
            self.index = faiss.read_index(INDEX_PATH)
            with open(MAPPING_PATH, "r") as f:
                self.id_map = json.load(f)
            return True
        return False
