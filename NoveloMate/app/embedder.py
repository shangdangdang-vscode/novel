from sentence_transformers import SentenceTransformer

MODEL_NAME = "BAAI/bge-small-zh"
model = SentenceTransformer(MODEL_NAME)

def embed_texts(texts):
    return model.encode(texts, convert_to_numpy=True, normalize_embeddings=True)
