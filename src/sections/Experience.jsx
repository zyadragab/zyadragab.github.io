import "../styles/experience.css";
import { events, jobs } from "../data/experience.js";
import Switcher from "../components/Switcher.jsx";

const Links = ({ links }) => (links?.length ? <p className="links">{links.map(([href, words]) => <a key={href} href={href}>{words}</a>)}</p> : null);
const Did = ({ job }) => <><ul className="points">{job.did.map((d) => <li key={d}>{d}</li>)}</ul><Links links={job.links} /></>;

// Three on the line. A longer career goes on in the list under it, so nobody has to scroll past twenty years
const latest = jobs.slice(0, 3);
const earlier = jobs.slice(3).map((j) => ({ id: j.id, anchor: j.id, title: j.role, line: j.org, when: j.when, body: <><p className="year-line">{j.org}</p><Did job={j} /></> }));

export default function Experience() {
  return (
    <section className="experience section" id="experience" aria-labelledby="experience-title">
      <div className="wrap">
        <header className="section-head"><h2 id="experience-title">Experience</h2></header>
        <ol className="timeline">
          {latest.map((j) => (
            <li key={j.id} id={j.id}>
              <p className="timeline-when">{j.when}</p>
              <h3>{j.role}</h3>
              <p className="timeline-org">{j.org}</p>
              <Did job={j} />
            </li>
          ))}
        </ol>
        {earlier.length > 0 && <><h3 className="sub" id="earlier">Earlier</h3><Switcher look="side" items={earlier} /></>}

        {events.length > 0 && <h3 className="sub" id="events">Events</h3>}
        <div className="events">
          {events.map((e) => (
            <article key={e.id} id={`event-${e.id}`} className={e.quote ? "event-big" : ""}>
              <div>
                <h4>{e.name}</h4>
                <p className="event-facts">{[e.role, e.when, e.place].filter(Boolean).join(", ")}</p>
                <p>{e.about}</p>
              </div>
              {e.quote && <div><blockquote>{e.quote}</blockquote><Links links={e.links} /></div>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
