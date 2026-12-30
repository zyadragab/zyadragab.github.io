import "../styles/skills.css";
import { person } from "../data/person.js";
import { areas } from "../data/skills.js";

const { heading, text, used, learned } = person.skills;

export default function Skills() {
  return (
    <section className="skills section" id="skills" aria-labelledby="skills-title">
      <div className="wrap">
        <header className="section-head">
          <h2 id="skills-title">{heading}</h2>
          <p>{text}</p>
        </header>
        <div className="areas">
          <p className="areas-names" aria-hidden="true"><span /><span>{used}</span><span>{learned}</span></p>
          {areas.map((a) => (
            <section key={a.id} className="area" aria-labelledby={`area-${a.id}`}>
              <div>
                <h3 id={`area-${a.id}`}>{a.name}</h3>
                <p>{a.text}</p>
              </div>
              <dl>
                {[["used", used, a.used], ["learned", learned, a.learned]].filter(([, , list]) => list.length).map(([look, where, list]) => (
                  <div key={look} className={look}>
                    <dt>{where}</dt>
                    <dd><ul className="pills">{list.map((s, i) => <li key={i}>{s}</li>)}</ul></dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
