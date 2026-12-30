import ProjectArt from "./ProjectArt.jsx";
import ProjectLinks from "./ProjectLinks.jsx";

// One of the big projects. The card says what it is and what you did, the case study says the rest.
export default function ProjectCard({ project: p, onOpen }) {
  const f = p.feature;
  return (
    <article className={`card ground-${f.ground}`} id={`project-${p.id}`} aria-labelledby={`${p.id}-title`}>
      <ProjectArt project={p} />
      <div className="card-text">
        <h3 id={`${p.id}-title`}>{f.title}</h3>
        <p className="card-sub">{f.sub}</p>
        <p>{f.short}</p>
        <ul className="pills" aria-label="Built with">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
        <div className="card-foot">
          <button type="button" className="button solid" onClick={() => onOpen(p.id)} aria-haspopup="dialog">Case study<span className="sr">: {f.title}</span></button>
          <ProjectLinks project={p} name={f.title} />
          <p>{p.status && <strong>{p.status}</strong>} {p.when}</p>
        </div>
      </div>
    </article>
  );
}
