from fastapi import APIRouter
from pydantic import BaseModel, Field

from services.ai_analyzer import analyze_resume_content

router = APIRouter(tags=["analysis"])


class AnalyzeRequest(BaseModel):
    resume_text: str = Field(..., min_length=20)


@router.post("/analyze")
def analyze_resume(payload: AnalyzeRequest):
    return analyze_resume_content(payload.resume_text)
