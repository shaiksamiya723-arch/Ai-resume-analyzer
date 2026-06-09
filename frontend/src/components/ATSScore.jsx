export default function ATSScore({ score = 0 }) {
  const normalized = Math.max(0, Math.min(100, Math.round(score)));

  return (
    <section className="panel score-panel">
      <div>
        <p className="eyebrow">ATS score</p>
        <h2>{normalized}%</h2>
      </div>
      <div
        className="score-ring"
        style={{ "--score": `${normalized * 3.6}deg` }}
        aria-label={`ATS score ${normalized} percent`}
      >
        <span>{normalized}</span>
      </div>
    </section>
  );
}
