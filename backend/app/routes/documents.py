
from pathlib import Path
import re

from fastapi import APIRouter, HTTPException
from app.services.pdf_processor import extract_text_from_pdf

router = APIRouter()

UPLOAD_DIR = Path("uploads")


@router.get("/{document_id}/text")
def get_document_text(document_id: str):

    if not re.fullmatch(r"[0-9a-f]{32}\.pdf", document_id):
        raise HTTPException(
            status_code=400,
            detail="Invalid document ID"
        )

    file_path = UPLOAD_DIR / document_id

    if not file_path.is_file():
        raise HTTPException(
            status_code=404,
            detail="Document not found"
        )

    try:
        result = extract_text_from_pdf(str(file_path))
        return result

    except Exception:
        raise HTTPException(
            status_code=400,
            detail="Unable to extract text from this PDF"
        )
