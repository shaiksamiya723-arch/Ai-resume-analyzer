import re

SKILL_KEYWORDS = {
    "aws",
    "azure",
    "c",
    "c++",
    "css",
    "django",
    "docker",
    "express",
    "fastapi",
    "flask",
    "git",
    "html",
    "java",
    "javascript",
    "kubernetes",
    "machine learning",
    "mongodb",
    "mysql",
    "node",
    "pandas",
    "postgresql",
    "python",
    "react",
    "sql",
    "tailwind",
    "typescript",
}


def extract_skills(text: str) -> list[str]:
    normalized = text.lower()
    skills = []

    for skill in SKILL_KEYWORDS:
        pattern = rf"(?<![\w+#]){re.escape(skill)}(?![\w+#])"
        if re.search(pattern, normalized):
            skills.append(skill.title() if skill not in {"aws", "css", "html", "sql"} else skill.upper())

    return sorted(skills)
