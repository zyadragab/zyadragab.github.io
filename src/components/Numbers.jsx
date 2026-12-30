import "../styles/numbers.css";

// Measured results. [label, value] or [label, before, after, technical name]
export default function Numbers({ rows }) {
  return (
    <dl className="numbers">
      {rows.map(([label, a, b, term]) => (
        <div key={label}>
          <dt>{term || label}{term && <span>{label}</span>}</dt>
          <dd><b>{b || a}</b>{b && <span>was {a}</span>}</dd>
        </div>
      ))}
    </dl>
  );
}
