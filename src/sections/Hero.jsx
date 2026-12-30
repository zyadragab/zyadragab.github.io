import "../styles/hero.css";
import { person } from "../data/person.js";
import Icon from "../components/Icon.jsx";
import Now from "../components/Now.jsx";

export default function Hero() {
  return (
    <section className="hero glass" id="top" aria-label="Introduction">
      <div className="wrap">
        <div className="hero-strip">
          <p className="hero-title">{person.title}</p>
          {person.open && <a className="hero-open" href="#contact">{person.open}</a>}
        </div>
        <h1 id="headline">{person.name}</h1>
        <div className="hero-body">
          <div>
            <p className="hero-intro">{person.intro}</p>
            <div className="actions">
              <a className="button main" href="#projects">Explore my work</a>
              <a className="button" href={person.cv} download>Download my CV</a>
            </div>
            <ul className="hero-links">
              {[...person.links].reverse().map((l) => (
                <li key={l.label}>
                  <a href={l.url} target={l.url.startsWith("mailto:") ? undefined : "_blank"} rel="noreferrer"><Icon name={l.icon} />{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <Now />
        </div>
        <dl className="hero-facts">
          {person.facts.map(([n, what], i) => <div key={i}><dt>{what}</dt><dd>{n}</dd></div>)}
        </dl>
      </div>
    </section>
  );
}
