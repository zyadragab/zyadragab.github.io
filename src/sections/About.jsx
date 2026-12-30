import "../styles/about.css";
import { person } from "../data/person.js";
import { chapters } from "../data/journey.js";
import { certificates } from "../data/certificates.js";
import Certificates from "../components/Certificates.jsx";
import Switcher from "../components/Switcher.jsx";

const tabs = chapters.map((c) => ({ id: c.id, anchor: `chapter-${c.id}`, title: c.title, line: c.short, when: c.span, body: <Chapter chapter={c} /> }));

export default function About() {
  return (
    <section className="about section" id="about" aria-labelledby="about-title">
      <div className="wrap">
        <header className="section-head"><h2 id="about-title">About me</h2></header>
        <div className="about-top">
          <div className="about-text">{person.about.map((p) => <p key={p}>{p}</p>)}</div>
          <div className="about-side">
            {person.side.map((s) => (
              <section key={s.title}><h3>{s.title}</h3><p>{s.strong && <><strong>{s.strong}</strong><br /></>}{s.text}</p></section>
            ))}
          </div>
        </div>

        <h3 className="sub" id="journey">How I got here</h3>
        <Switcher look="top" items={tabs} />

        {certificates.length > 0 && <Certificates />}
      </div>
    </section>
  );
}

function Chapter({ chapter: c }) {
  return (
    <>
      <p className="year-line">{c.short}</p>
      <ol className="moments">
        {c.moments.map((m) => (
          <li key={m.id} id={`moment-${m.id}`}>
            <p className="moment-when">{m.when}</p>
            <h5>{m.title}</h5>
            <p>{m.text}</p>
            {m.links && <p className="moment-links">{m.links.map(([href, words]) => <a key={href} href={href} aria-label={`${words}: ${m.title}`}>{words}</a>)}</p>}
          </li>
        ))}
      </ol>
    </>
  );
}
