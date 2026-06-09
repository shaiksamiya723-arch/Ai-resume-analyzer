from pathlib import Path
import os
import shutil
from uuid import uuid4

from fastapi import APIRouter, File, HTTPException, UploadFile

from services.pdf_parser import extract_resume_text

router = APIRouter(tags=["upload"])


@router.post("/upload")
async def upload_resume(file: UploadFile = File(...)):
    extension = Path(file.filename or "").suffix.lower()

    if extension not in {".pdf", ".txt"}:
        raise HTTPException(status_code=400, detail="Upload a PDF or TXT resume.")

    upload_dir = Path(os.getenv("UPLOAD_DIR", "uploads"))
    upload_dir.mkdir(parents=True, exist_ok=True)
    saved_path = upload_dir / f"{uuid4().hex}{extension}"

    with saved_path.open("wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    resume_text = extract_resume_text(saved_path)

    if not resume_text.strip():
        raise HTTPException(status_code=422, detail="Could not extract readable text from the resume.")

    return {
        "filename": file.filename,
        "stored_filename": saved_path.name,
        "resume_text": resume_text,
    }
