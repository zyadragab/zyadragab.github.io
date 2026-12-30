import Steps from "./Steps.jsx";

// The picture on top of a card. It is drawn from the work's own data, or it is a real picture. Never a stock photo.
export default function ProjectArt({ project: p }) {
  const { type, before, after, text, alt, wide, narrow, unit, rows } = p.feature.art;
  if (type === "dots") {
    return (
      <figure className="art art-dots">
        <div className="dots" aria-hidden="true">{Array.from({ length: before }, (_, i) => <i key={i} className={i < after ? "on" : ""} />)}</div>
        <figcaption><b>{before} to {after}</b><span>{text}</span></figcaption>
      </figure>
    );
  }
  if (type === "field") {
    return (
      <figure className="art art-dots">
        <Field total={before} lit={after} row={wide} look="wide" />
        <Field total={before} lit={after} row={narrow} look="narrow" />
        <figcaption><b>{before.toLocaleString("en")} to {after}</b><span>{text}</span></figcaption>
      </figure>
    );
  }
  if (type === "scores") {
    return (
      <div className="art">
        <ul className="scores">{rows.map(([name, value], i) => <li key={name} className={i ? "" : "best"}><span>{name}</span><b>{value}</b></li>)}</ul>
        <p className="scores-unit">{unit}</p>
      </div>
    );
  }
  if (type === "screen") {
    return <figure className="art art-screen screen"><img src={`projects/${p.id}.webp`} width="1200" height="750" alt={alt} loading="lazy" decoding="async" /></figure>;
  }
  return <div className="art"><Steps steps={p.steps} look={type === "list" ? "list" : "chain"} /></div>;
}

// Hundreds of dots as one drawing: a repeated pattern for all of them, and the few that are left on top
function Field({ total, lit, row, look }) {
  const id = `dot-${look}`;
  return (
    <svg className={`field ${look}`} viewBox={`0 0 ${row} ${total / row}`} aria-hidden="true">
      <pattern id={id} width="1" height="1" patternUnits="userSpaceOnUse"><circle cx="0.5" cy="0.5" r="0.32" /></pattern>
      <rect width={row} height={total / row} fill={`url(#${id})`} />
      {Array.from({ length: lit }, (_, i) => <circle key={i} className="on" cx={i + 0.5} cy="0.5" r="0.44" />)}
    </svg>
  );
}
