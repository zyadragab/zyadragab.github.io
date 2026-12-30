import { useState } from "react";
import { person } from "./data/person.js";
import Intro, { introIsDue } from "./components/Intro.jsx";
import Nav from "./components/Nav.jsx";
import Hero from "./sections/Hero.jsx";
import Belief from "./sections/Belief.jsx";
import Projects from "./sections/Projects.jsx";
import Experience from "./sections/Experience.jsx";
import Skills from "./sections/Skills.jsx";
import About from "./sections/About.jsx";
import Contact from "./sections/Contact.jsx";
import { useAnchors } from "./lib/useAnchors.js";
import { useScrollMotion } from "./lib/scrollMotion.js";

export default function App() {
  useScrollMotion(); // before useAnchors, so that a shared link finds everything standing still
  useAnchors();
  const [intro, setIntro] = useState(introIsDue);
  return (
    <>
      {intro && <Intro onDone={() => setIntro(false)} />}
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <Belief />
        <Projects />
        <Skills />
        <Experience />
        <About />
        <Contact />
      </main>
      <footer className="footer">
        <div className="wrap">
          <p>{person.name}</p>
          <a href="#top">Back to top</a>
        </div>
      </footer>
    </>
  );
}
