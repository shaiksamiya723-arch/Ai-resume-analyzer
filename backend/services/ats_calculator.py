SECTION_KEYWORDS = {
    "experience": ["experience", "employment", "work history"],
    "education": ["education", "degree", "university", "college"],
    "skills": ["skills", "technical skills", "technologies"],
    "projects": ["projects", "portfolio"],
}


def calculate_ats_score(text: str, skills: list[str]) -> int:
    normalized = text.lower()
    score = 20

    score += min(len(skills) * 5, 30)

    for keywords in SECTION_KEYWORDS.values():
        if any(keyword in normalized for keyword in keywords):
            score += 10

    if "@" in text:
        score += 5

    if any(token in normalized for token in ["github", "linkedin", "portfolio"]):
        score += 5

    return max(0, min(score, 100))
