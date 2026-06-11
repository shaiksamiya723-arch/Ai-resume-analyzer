export default function InterviewPrep({ questions = [], onGenerate, disabled, isLoading }) {
  return (
    <section className="panel interview-panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Interview prep</p>
          <p className="panel-subtitle">Generate tailored questions for your next interview.</p>
        </div>
        <button type="button" onClick={onGenerate} disabled={disabled || isLoading}>
          {isLoading ? "Generating..." : "Generate questions"}
        </button>
      </div>

      {questions.length ? (
        <ol className="question-list">
          {questions.map((question, index) => (
            <li key={index}>{question}</li>
          ))}
        </ol>
      ) : (
        <p className="muted">Use your resume and job description to create interview questions tailored to your match.</p>
      )}
    </section>
  );
}
