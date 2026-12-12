
from pathlib import Path
from pypdf import PdfReader


def extract_text_from_pdf(file_path: str):

    path = Path(file_path)

    if not path.is_file():
        raise FileNotFoundError("PDF file not found")

    reader = PdfReader(str(path))

    pages = []

    for page_number, page in enumerate(reader.pages, start=1):

        text = page.extract_text() or ""

        if text.strip():
            pages.append({
                "page": page_number,
                "text": text
            })

    return {
        "total_pages": len(reader.pages),
        "extracted_pages": len(pages),
        "pages": pages
    }
