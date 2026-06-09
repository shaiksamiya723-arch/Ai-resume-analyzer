export default function Suggestions({ suggestions = [] }) {
  return (
    <section className="panel">
      <p className="eyebrow">Suggestions</p>
      {suggestions.length ? (
        <ul className="suggestions">
          {suggestions.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : (
        <p className="muted">Suggestions will appear after analysis.</p>
      )}
    </section>
  );
}
