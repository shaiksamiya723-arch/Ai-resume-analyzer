import { useState } from "react";
import ATSScore from "./components/ATSScore.jsx";
import InterviewPrep from "./components/InterviewPrep.jsx";
import JobMatcher from "./components/JobMatcher.jsx";
import ResumeUpload from "./components/ResumeUpload.jsx";
import SkillsList from "./components/SkillsList.jsx";
import Suggestions from "./components/Suggestions.jsx";
import {
  analyzeResume,
  generateInterviewQuestions,
  matchJob,
  uploadResume
} from "./services/api.js";

export default function App() {
  const [resumeText, setResumeText] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [jobMatch, setJobMatch] = useState(null);
  const [interviewQuestions, setInterviewQuestions] = useState([]);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isInterviewLoading, setIsInterviewLoading] = useState(false);

  async function handleFileSelected(file) {
    setIsLoading(true);
    setError("");
    setStatus("Reading resume...");

    try {
      const uploaded = await uploadResume(file);
      setResumeText(uploaded.resume_text);
      setStatus("Analyzing resume...");
      const result = await analyzeResume(uploaded.resume_text);
      setAnalysis(result);
      setStatus("Analysis complete");
    } catch (err) {
      setError(err.message);
      setStatus("");
    } finally {
      setIsLoading(false);
    }
  }

  async function handleJobMatch() {
    if (!resumeText || !jobDescription.trim()) return;

    setIsLoading(true);
    setError("");

    try {
      const result = await matchJob(resumeText, jobDescription);
      setJobMatch(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleGenerateInterviewQuestions() {
    if (!resumeText) {
      setError("Upload a resume before generating interview questions.");
      return;
    }

    if (!jobDescription.trim()) {
      setError("Add a job description to generate tailored interview questions.");
      return;
    }

    setIsInterviewLoading(true);
    setError("");

    try {
      const result = await generateInterviewQuestions(analysis?.skills, jobDescription);
      setInterviewQuestions(result.questions ?? []);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsInterviewLoading(false);
    }
  }

  const resumeScore = analysis?.ats_score ?? null;
  const skillsFound = analysis?.skills?.length ?? 0;
  const jobMatchScore = jobMatch?.match_score ?? null;
  const missingSkillsCount = Array.isArray(jobMatch?.missing_skills)
    ? jobMatch.missing_skills.length
    : Array.isArray(analysis?.missing_skills)
    ? analysis.missing_skills.length
    : null;

  return (
    <main className="app-shell">
      <section className="hero-panel">
        <div className="hero-copy">
          <p className="eyebrow">AI Resume Analyzer</p>
          <h1>Understand resume fit faster.</h1>
          <p className="hero-text">
            Upload a resume to get instant ATS scoring, skills insights, and job match feedback.
          </p>
          <div className="hero-doodle" aria-hidden="true">
            <svg viewBox="0 0 320 240" width="320" height="240" role="img" aria-label="Resume doodle illustration">
              <rect x="24" y="22" width="180" height="196" rx="24" fill="#fff" stroke="#9D8189" strokeWidth="2" />
              <rect x="48" y="50" width="124" height="18" rx="9" fill="#F4ACB7" />
              <rect x="48" y="82" width="96" height="12" rx="6" fill="#FFC0D4" />
              <rect x="48" y="104" width="140" height="10" rx="5" fill="#FFE5D9" />
              <rect x="48" y="126" width="112" height="10" rx="5" fill="#FFC0D4" />
              <rect x="48" y="148" width="80" height="10" rx="5" fill="#F4ACB7" />
              <rect x="48" y="170" width="60" height="10" rx="5" fill="#FFE5D9" />
              <circle cx="255" cy="67" r="20" fill="#D8E2DC" opacity="0.9" />
              <circle cx="280" cy="40" r="10" fill="#F4ACB7" opacity="0.9" />
              <circle cx="250" cy="134" r="14" fill="#FFC0D4" opacity="0.95" />
              <circle cx="294" cy="165" r="10" fill="#9D8189" opacity="0.14" />
              <path d="M209 44l36-14" stroke="#9D8189" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
              <path d="M231 68l24-10" stroke="#9D8189" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
            </svg>
          </div>
        </div>
        <ResumeUpload onFileSelected={handleFileSelected} isLoading={isLoading} />
      </section>

      <section className="stats-row">
        <div className="metric-card">
          <p className="metric-label">Resume Score</p>
          <strong>{resumeScore !== null ? `${resumeScore}%` : "—"}</strong>
        </div>
        <div className="metric-card">
          <p className="metric-label">Skills Found</p>
          <strong>{skillsFound}</strong>
        </div>
        <div className="metric-card">
          <p className="metric-label">Job Match</p>
          <strong>{jobMatchScore !== null ? `${jobMatchScore}%` : "—"}</strong>
        </div>
        <div className="metric-card">
          <p className="metric-label">Missing Skills</p>
          <strong>{missingSkillsCount !== null ? missingSkillsCount : "—"}</strong>
        </div>
      </section>

      {(status || error) && (
        <div className={error ? "notice error" : "notice"}>
          {error || status}
        </div>
      )}

      <section className="dashboard-grid">
        <div className="workflow-column">
          <SkillsList skills={analysis?.skills} />
          <JobMatcher
            jobDescription={jobDescription}
            onJobDescriptionChange={setJobDescription}
            onMatch={handleJobMatch}
            match={jobMatch}
            disabled={isLoading || !resumeText || !jobDescription.trim()}
          />
          <InterviewPrep
            questions={interviewQuestions}
            onGenerate={handleGenerateInterviewQuestions}
            disabled={!resumeText || !jobDescription.trim()}
            isLoading={isInterviewLoading}
          />
        </div>

        <div className="insights-column">
          <ATSScore score={analysis?.ats_score} />
          <Suggestions suggestions={analysis?.suggestions} />
        </div>
      </section>
    </main>
  );
}
