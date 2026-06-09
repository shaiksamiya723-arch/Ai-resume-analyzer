import { SearchCheck } from "lucide-react";

export default function JobMatcher({
  jobDescription,
  onJobDescriptionChange,
  onMatch,
  match,
  disabled
}) {
  return (
    <section className="panel job-panel">
      <p className="eyebrow">Job match</p>
      <textarea
        value={jobDescription}
        onChange={(event) => onJobDescriptionChange(event.target.value)}
        placeholder="Paste a job description..."
      />
      <button type="button" onClick={onMatch} disabled={disabled}>
        <SearchCheck size={18} aria-hidden="true" />
        Match job
      </button>
      {match && (
        <div className="match-result">
          <strong>{match.match_score}% match</strong>
          <p>{match.summary}</p>
        </div>
      )}
    </section>
  );
}
