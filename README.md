# AI Resume Analyzer

AI Resume Analyzer is a full-stack web app for uploading a resume, extracting skills, calculating an ATS-style score, and comparing the resume against a job description.

## Tech Stack

- Frontend: React, Vite, lucide-react
- Backend: FastAPI, pypdf
- API style: JSON endpoints under `/api`

## Project Structure

```text
ai-resume-analyzer/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── routes/
│   ├── services/
│   ├── uploads/
│   ├── main.py
│   ├── requirements.txt
│   └── .env.example
├── README.md
└── .gitignore
```

## Backend Setup

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
uvicorn main:app --reload
```

The backend runs at `http://localhost:8000`.

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at `http://localhost:5173` and proxies `/api` requests to the backend.

## API Endpoints

- `POST /api/upload`: Upload a PDF or TXT resume.
- `POST /api/analyze`: Analyze resume text and return ATS score, detected skills, and suggestions.
- `POST /api/job-match`: Compare resume text with a job description.
- `GET /api/health`: Health check.

## Notes

The current analyzer uses deterministic keyword extraction and scoring so the app works without a paid AI API key. The `backend/services/ai_analyzer.py` module is the right place to add an LLM-based analyzer later.
