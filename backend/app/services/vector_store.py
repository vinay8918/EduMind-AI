
from pathlib import Path

from langchain_core.documents import Document
from langchain_community.vectorstores import FAISS

from app.services.embedding import get_embedding_model

VECTOR_DB_DIR = Path("vector_db")


def create_vector_store(chunks, document_id):

    embeddings = get_embedding_model()

    documents = []

    for chunk in chunks:

        document = Document(
            page_content=chunk["text"],
            metadata={
                "page": chunk["page"],
                "document_id": document_id
            }
        )

        documents.append(document)

    vector_store = FAISS.from_documents(
        documents,
        embeddings
    )

    # Create a separate folder for each PDF
    document_vector_dir = VECTOR_DB_DIR / document_id

    document_vector_dir.mkdir(
        parents=True,
        exist_ok=True
    )

    vector_store.save_local(
        str(document_vector_dir)
    )

    return vector_store


def load_vector_store(document_id):

    embeddings = get_embedding_model()

    document_vector_dir = VECTOR_DB_DIR / document_id

    if not document_vector_dir.exists():
        raise FileNotFoundError("Vector database not found")

    vector_store = FAISS.load_local(
        str(document_vector_dir),
        embeddings,
        allow_dangerous_deserialization=True
    )

    return vector_store
