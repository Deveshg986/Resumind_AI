from fastapi import APIRouter, UploadFile, File, Form
from app.services.pdfparser import extract_text

router = APIRouter(
    prefix="/resume",
    tags=["Resume"]
)

@router.post("/upload")
async def upload_resume(
    file: UploadFile = File(...),
    jobRole: str = Form(...)
):

    # Read PDF Bytes
    pdf_bytes = await file.read()

    # Extract Resume Text
    resume_text = extract_text(pdf_bytes)

    print(f"Extracted Text: {resume_text[:500]}")

    return {
        "filename": file.filename,
        "jobRole": jobRole,
        "resume_text": resume_text[:1000]
    }