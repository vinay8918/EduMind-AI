from langchain_google_genai import GoogleGenerativeAIEmbeddings
from app.config.settings import GEMINI_API_KEY


def get_embedding_model():
    return GoogleGenerativeAIEmbeddings(
        model="models/gemini-embedding-001",
        google_api_key=GEMINI_API_KEY
    )


def create_embeddings(chunks):
    embeddings = get_embedding_model()

    texts = [chunk["text"] for chunk in chunks]

    vectors = embeddings.embed_documents(texts)

    return vectors