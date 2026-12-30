export default function ProjectLinks({ project: p, name = p.name }) {
  if (!p.links.length) return null;
  return (
    <ul className="project-links">
      {p.links.map((l) => (
        <li key={l.url}>
          <a className="button" href={l.url} target="_blank" rel="noreferrer">{l.label}<span className="sr"> of {name} (opens in a new tab)</span></a>
        </li>
      ))}
    </ul>
  );
}
