from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
import os

from routes.analyze import router as analyze_router
from routes.job_match import router as job_match_router
from routes.upload import router as upload_router

load_dotenv()

app = FastAPI(title="AI Resume Analyzer API", version="0.1.0")

origins = [
    origin.strip()
    for origin in os.getenv("ALLOWED_ORIGINS", "http://localhost:5173").split(",")
    if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(upload_router, prefix="/api")
app.include_router(analyze_router, prefix="/api")
app.include_router(job_match_router, prefix="/api")


@app.get("/api/health")
def health_check():
    return {"status": "ok"}
