from services.ats_calculator import calculate_ats_score
from services.skill_extractor import extract_skills


def analyze_resume_content(resume_text: str) -> dict:
    skills = extract_skills(resume_text)
    score = calculate_ats_score(resume_text, skills)
    suggestions = build_suggestions(resume_text, skills, score)

    return {
        "ats_score": score,
        "skills": skills,
        "suggestions": suggestions,
    }


def build_suggestions(resume_text: str, skills: list[str], score: int) -> list[str]:
    normalized = resume_text.lower()
    suggestions = []

    if score < 75:
        suggestions.append("Add clear section headings for skills, experience, education, and projects.")

    if len(skills) < 6:
        suggestions.append("Include more role-relevant technical skills using exact keywords from target jobs.")

    if not any(word in normalized for word in ["built", "improved", "reduced", "increased", "created"]):
        suggestions.append("Start bullet points with action verbs and measurable outcomes.")

    if "linkedin" not in normalized and "github" not in normalized:
        suggestions.append("Add a LinkedIn, GitHub, or portfolio link if relevant.")

    return suggestions or ["Resume structure looks solid. Tailor keywords for each job application."]
