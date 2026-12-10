import json
from pathlib import Path
import numpy as np
from google.genai import types


EMBEDDING_MODEL = "gemini-embedding-001"
KNOWLEDGE_BASE_PATH = Path(__file__).parent / "knowledge_base.json"

# load entries from json file
def load_knowledge_base():
    with open(KNOWLEDGE_BASE_PATH, "r", encoding="utf-8") as file:
        knowledge_base = json.load(file)
    return knowledge_base

# turn each entry into embedding vectors
def create_document_embeddings(client, knowledge_base):
    documents = [entry["content"] for entry in knowledge_base]
    return get_embeddings(client, documents, "RETRIEVAL_DOCUMENT")

def get_embeddings(client, texts, task_type):
    response = client.models.embed_content(
        model=EMBEDDING_MODEL,
        contents=texts,
        config=types.EmbedContentConfig(task_type=task_type)
    )
    vectors = [embedding.values for embedding in response.embeddings]
    return np.array(vectors, dtype=np.float32)

# calculate cosine simularity
def cosine_similarity(vectorA, vectorB):
    return np.dot(vectorA, vectorB) / (np.linalg.norm(vectorA) * np.linalg.norm(vectorB))

# get most relevant based on similarity
def retrieve_relevant_entries(client, question, knowledge_base, document_embeddings, top_k=2):
    query_vector = get_embeddings(client, question, "RETRIEVAL_QUERY")[0]
    results = []

    for index, entry in enumerate(knowledge_base):
        score = float(cosine_similarity(query_vector, document_embeddings[index]))
        results.append({"entry": entry, "score": score})

    # highest score
    results.sort(key=lambda entry: entry["score"], reverse=True)
    return results[:top_k]
