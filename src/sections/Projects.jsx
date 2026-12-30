import { useRef } from "react";
import "../styles/projects.css";
import { person } from "../data/person.js";
import { featured, projects } from "../data/projects.js";
import CaseStudies from "../components/CaseStudies.jsx";
import Icon from "../components/Icon.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import SmallProject from "../components/SmallProject.jsx";
import Switcher from "../components/Switcher.jsx";

const others = projects.filter((p) => !p.feature).map((p) => ({ id: p.id, anchor: `project-${p.id}`, title: p.name, line: p.line, when: p.when, body: <SmallProject project={p} /> }));
const checks = projects.some((p) => p.steps?.flat().some((s) => s === 1));

const { heading, text, empty } = person.projects;

export default function Projects() {
  const studies = useRef(null);
  if (!projects.length) {
    const [words, url] = empty.link;
    return (
      <section className="projects section" id="projects" aria-labelledby="projects-title">
        <div className="wrap">
          <header className="section-head"><h2 id="projects-title">{heading}</h2></header>
          <div className="projects-empty">
            <div><h3>{empty.title}</h3><p>{empty.text}</p></div>
            <a className="button main" href={url} target="_blank" rel="noreferrer">{words}<span className="sr"> (opens in a new tab)</span></a>
          </div>
        </div>
      </section>
    );
  }
  return (
    <section className="projects section" id="projects" aria-labelledby="projects-title">
      <div className="wrap">
        <header className="section-head">
          <h2 id="projects-title">{heading}</h2>
          <p>{text}{checks && <> A step with a stop sign <span className="legend"><Icon name="stop" /></span> is a check that can stop the work.</>}</p>
        </header>
        <div className="cards-grid">{featured.map((p) => <ProjectCard key={p.id} project={p} onOpen={(id) => studies.current.open(id)} />)}</div>
        {featured.length > 0 && <CaseStudies ref={studies} />}
        {others.length > 0 && <h3 className="sub" id="more-projects">More {heading.toLowerCase()}</h3>}
        {others.length > 0 && <Switcher look="side" items={others} />}
      </div>
    </section>
  );
}
