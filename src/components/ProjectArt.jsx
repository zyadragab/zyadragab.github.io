import Steps from "./Steps.jsx";

// The picture on top of a card. It is drawn from the work's own data, or it is a real picture. Never a stock photo.
export default function ProjectArt({ project: p }) {
  const { type, before, after, text, alt } = p.feature.art;
  if (type === "dots") {
    return (
      <figure className="art art-dots">
        <div className="dots" aria-hidden="true">{Array.from({ length: before }, (_, i) => <i key={i} className={i < after ? "on" : ""} />)}</div>
        <figcaption><b>{before} to {after}</b><span>{text}</span></figcaption>
      </figure>
    );
  }
  if (type === "screen") {
    return <figure className="art art-screen screen"><img src={`projects/${p.id}.webp`} width="1200" height="750" alt={alt} loading="lazy" decoding="async" /></figure>;
  }
  return <div className="art"><Steps steps={p.steps} look={type === "list" ? "list" : "chain"} /></div>;
}
