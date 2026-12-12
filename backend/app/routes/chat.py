
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field
import traceback

from app.services.rag_pipeline import ask_question

router = APIRouter()


class ChatRequest(BaseModel):
    question: str = Field(min_length=1, max_length=2000)
    document_id: str = Field(min_length=1, max_length=100)


@router.post("/chat")
def chat(request: ChatRequest):
    try:
        result = ask_question(
            request.question,
            request.document_id
        )

        return {
            "question": request.question,
            "document_id": request.document_id,
            "answer": result["answer"],
            "sources": result["sources"]
        }

    except FileNotFoundError:
        raise HTTPException(
            status_code=404,
            detail="Document database not found. Please upload the PDF first."
        )

    except Exception as e:
        print("CHAT ERROR:", str(e))
        traceback.print_exc()

        raise HTTPException(
            status_code=500,
            detail=str(e)
        )
