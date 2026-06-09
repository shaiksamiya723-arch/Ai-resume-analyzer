import { useState } from "react";
import ATSScore from "./components/ATSScore.jsx";
import JobMatcher from "./components/JobMatcher.jsx";
import ResumeUpload from "./components/ResumeUpload.jsx";
import SkillsList from "./components/SkillsList.jsx";
import Suggestions from "./components/Suggestions.jsx";
import { analyzeResume, matchJob, uploadResume } from "./services/api.js";

export default function App() {
  const [resumeText, setResumeText] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [jobMatch, setJobMatch] = useState(null);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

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

  return (
    <main className="app-shell">
      <section className="intro">
        <div>
          <p className="eyebrow">AI Resume Analyzer</p>
          <h1>Analyze resumes, find skill gaps, and compare jobs.</h1>
        </div>
        <ResumeUpload onFileSelected={handleFileSelected} isLoading={isLoading} />
      </section>

      {(status || error) && (
        <div className={error ? "notice error" : "notice"}>
          {error || status}
        </div>
      )}

      <section className="dashboard">
        <ATSScore score={analysis?.ats_score} />
        <SkillsList skills={analysis?.skills} />
        <Suggestions suggestions={analysis?.suggestions} />
        <JobMatcher
          jobDescription={jobDescription}
          onJobDescriptionChange={setJobDescription}
          onMatch={handleJobMatch}
          match={jobMatch}
          disabled={isLoading || !resumeText || !jobDescription.trim()}
        />
      </section>
    </main>
  );
}
