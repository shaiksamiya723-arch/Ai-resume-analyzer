export default function SkillsList({ skills = [] }) {
  return (
    <section className="panel">
      <p className="eyebrow">Detected skills</p>
      <div className="skill-list">
        {skills.length ? (
          skills.map((skill) => <span key={skill}>{skill}</span>)
        ) : (
          <p className="muted">Upload a resume to extract skills.</p>
        )}
      </div>
    </section>
  );
}
