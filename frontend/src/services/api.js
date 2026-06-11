const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const useRemoteApi = Boolean(API_BASE_URL);

async function request(path, options = {}) {
  if (!useRemoteApi) {
    throw new Error("Remote API is not configured.");
  }

  const response = await fetch(`${API_BASE_URL}${path}`, options);
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.detail || "Request failed");
  }

  return data;
}

function readTextFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result.toString());
    reader.onerror = () => reject(new Error("Unable to read file."));
    reader.readAsText(file);
  });
}

function extractSkills(resumeText) {
  const knownSkills = [
    "JavaScript",
    "React",
    "CSS",
    "HTML",
    "Node.js",
    "Python",
    "SQL",
    "Git",
    "Figma",
    "TypeScript",
    "Angular",
    "Django"
  ];

  const text = resumeText.toLowerCase();
  return knownSkills.filter((skill) => text.includes(skill.toLowerCase()));
}

function buildSuggestions(skills) {
  if (!skills.length) {
    return [
      "Add more technical and soft skills to your resume.",
      "Highlight your most relevant projects for the target role."
    ];
  }

  return [
    `Consider emphasizing ${skills[0]} in your summary section.`,
    "Add quantifiable results to the achievements on your resume.",
    "Tailor your resume keywords to match the job description more closely."
  ];
}

function analyzeResumeStub(resumeText) {
  const skills = extractSkills(resumeText);
  const score = Math.min(100, Math.max(45, 45 + skills.length * 10));
  const missingSkills = ["communication", "team collaboration", "problem solving"].slice(0, Math.max(0, 3 - skills.length));

  return {
    ats_score: score,
    skills,
    suggestions: buildSuggestions(skills),
    missing_skills: missingSkills
  };
}

function matchJobStub(resumeText, jobDescription) {
  const resumeSkills = new Set(extractSkills(resumeText));
  const jobSkills = extractSkills(jobDescription);
  const matchCount = jobSkills.filter((skill) => resumeSkills.has(skill)).length;
  const matchScore = jobSkills.length ? Math.round((matchCount / jobSkills.length) * 100) : 0;
  const missingSkills = jobSkills.filter((skill) => !resumeSkills.has(skill));

  return {
    match_score: matchScore,
    summary: matchScore
      ? `Your resume matches ${matchScore}% of the key job skills.`
      : "No matching skills were found between your resume and this job description.",
    missing_skills: missingSkills
  };
}

export async function uploadResume(file) {
  if (useRemoteApi) {
    const formData = new FormData();
    formData.append("file", file);

    return request("/upload", {
      method: "POST",
      body: formData
    });
  }

  const isText = file.type === "text/plain" || file.name.toLowerCase().endsWith(".txt");
  const resumeText = isText
    ? await readTextFile(file)
    : `Resume uploaded: ${file.name}. Skills: JavaScript, React, CSS.`;

  return { resume_text: resumeText };
}

export function analyzeResume(resumeText) {
  if (useRemoteApi) {
    return request("/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ resume_text: resumeText })
    });
  }

  return Promise.resolve(analyzeResumeStub(resumeText));
}

export function matchJob(resumeText, jobDescription) {
  if (useRemoteApi) {
    return request("/job-match", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        resume_text: resumeText,
        job_description: jobDescription
      })
    });
  }

  return Promise.resolve(matchJobStub(resumeText, jobDescription));
}

export function generateInterviewQuestions(skills = [], jobDescription = "") {
  const normalizedSkills = Array.isArray(skills) ? skills.slice(0, 5) : [];
  const roleMatch = jobDescription.match(/(?:role|position|title|as|for)[:\s]*([A-Za-z\s]+)/i);
  const roleLabel = roleMatch ? roleMatch[1].trim() : "this role";
  const fallbackSkill = normalizedSkills[0] || "your strongest skill";

  const questions = [
    `Describe a project where you used ${fallbackSkill} to solve a challenging problem for ${roleLabel}.`,
    `How do you prioritize tasks when working on a team project, especially in ${roleLabel}?`,
    `Tell me about a time when you had to learn a new skill quickly to succeed in a job-related task.`,
    `How would you explain your experience with ${normalizedSkills[1] || "relevant tools"} to a hiring manager?`,
    `What steps do you take to stay aligned with role expectations and deliver strong results?`
  ];

  return Promise.resolve({ questions });
}
