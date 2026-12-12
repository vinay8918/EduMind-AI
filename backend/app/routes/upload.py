
from fastapi import APIRouter, UploadFile, File, HTTPException
from pathlib import Path
import shutil
import uuid
import traceback

from app.services.pdf_processor import extract_text_from_pdf
from app.services.text_splitter import split_text
from app.services.vector_store import create_vector_store

router = APIRouter()

UPLOAD_DIR = Path("uploads")
UPLOAD_DIR.mkdir(exist_ok=True)


@router.post("/upload")
async def upload_pdf(file: UploadFile = File(...)):

    if Path(file.filename or "").suffix.lower() != ".pdf":
        raise HTTPException(
            status_code=400,
            detail="Only PDF files are allowed"
        )

    filename = f"{uuid.uuid4().hex}.pdf"
    file_path = UPLOAD_DIR / filename

    try:
        # Step 1: Save PDF
        with file_path.open("wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        print("PDF saved successfully")

        # Step 2: Extract text
        extracted_data = extract_text_from_pdf(str(file_path))

        print("PDF extraction completed")

        if not extracted_data["pages"]:
            raise HTTPException(
                status_code=400,
                detail="No readable text found in PDF"
            )

        # Step 3: Split text
        chunks = split_text(extracted_data["pages"])

        print("Text chunking completed:", len(chunks))

        # Step 4: Create FAISS database
        create_vector_store(chunks, filename)

        print("FAISS database created successfully")

        return {
            "message": "PDF uploaded and processed successfully",
            "filename": file.filename,
            "document_id": filename,
            "total_pages": extracted_data["total_pages"],
            "total_chunks": len(chunks)
        }

    except HTTPException:
        file_path.unlink(missing_ok=True)
        raise

    except Exception as e:
        print("PDF PROCESSING ERROR:", str(e))
        traceback.print_exc()

        file_path.unlink(missing_ok=True)

        raise HTTPException(
            status_code=500,
            detail="PDF processing failed"
        )

    finally:
        await file.close()
