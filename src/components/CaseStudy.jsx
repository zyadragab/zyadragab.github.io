import Steps from "./Steps.jsx";
import Numbers from "./Numbers.jsx";
import ProjectLinks from "./ProjectLinks.jsx";

// Everything about one of the big projects. On a laptop it fits the window without scrolling.
export default function CaseStudy({ project: p }) {
  const f = p.feature;
  return (
    <div className="study">
      <div className="study-top">
        <div>
          <h3>The problem</h3>
          <p>{f.problem}</p>
          <h3>What I did</h3>
          <p>{f.role}</p>
        </div>
        <div>
          <h3>How it’s built</h3>
          <ul className="points">{f.details.map((d) => <li key={d}>{d}</li>)}</ul>
        </div>
        <div>
          {f.shot && (
            <figure>
              <div className="screen"><img src={`projects/${p.id}.webp`} width="1200" height="750" alt={`Screenshot of ${f.title}`} decoding="async" /></div>
              <figcaption>{f.shot}</figcaption>
            </figure>
          )}
          {f.note && <p className="care note">{f.note}</p>}
          <ProjectLinks project={p} name={f.title} />
        </div>
      </div>
      {(f.result || p.numbers) && (
        <div className="study-results">
          <h3>{f.result ? "Result" : "Results"}</h3>
          {f.result ? <p className="result"><b>{f.result[0]}</b> {f.result[1]}</p> : <Numbers rows={p.numbers} />}
          <p className="care">{f.result ? f.result[2] : p.care}</p>
        </div>
      )}
      <div className="study-steps">
        <h3>How it works</h3>
        <Steps steps={p.steps} look="flow" />
        <ul className="pills" aria-label="Built with">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
      </div>
    </div>
  );
}
