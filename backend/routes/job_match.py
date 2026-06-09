from fastapi import APIRouter
from pydantic import BaseModel, Field

from services.skill_extractor import extract_skills

router = APIRouter(tags=["job matching"])


class JobMatchRequest(BaseModel):
    resume_text: str = Field(..., min_length=20)
    job_description: str = Field(..., min_length=20)


@router.post("/job-match")
def match_job(payload: JobMatchRequest):
    resume_skills = set(extract_skills(payload.resume_text))
    job_skills = set(extract_skills(payload.job_description))

    if not job_skills:
        return {
            "match_score": 0,
            "matched_skills": [],
            "missing_skills": [],
            "summary": "No tracked skills were found in the job description.",
        }

    matched = sorted(resume_skills & job_skills)
    missing = sorted(job_skills - resume_skills)
    score = round((len(matched) / len(job_skills)) * 100)

    return {
        "match_score": score,
        "matched_skills": matched,
        "missing_skills": missing,
        "summary": f"Matched {len(matched)} of {len(job_skills)} tracked skills from the job description.",
    }
