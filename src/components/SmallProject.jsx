import Steps from "./Steps.jsx";
import Numbers from "./Numbers.jsx";
import ProjectLinks from "./ProjectLinks.jsx";

// What a smaller project says when it is chosen
export default function SmallProject({ project: p }) {
  return (
    <div className="small">
      <p className="small-name" aria-hidden="true">{p.name}</p>
      <p className="small-line">{p.line}</p>
      <p>{p.about}{p.team && ` ${p.team}`}</p>
      {p.numbers && <Numbers rows={p.numbers} />}
      {p.care && <p className="care">{p.care}</p>}
      {p.steps && <Steps steps={p.steps} look="chain" />}
      <div className="small-foot">
        <ul className="pills" aria-label="Built with">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
        <ProjectLinks project={p} />
      </div>
    </div>
  );
}
