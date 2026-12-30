import { useEffect, useRef, useState } from "react";
import "../styles/nav.css";
import { person } from "../data/person.js";
import { useCurrentSection } from "../lib/useCurrentSection.js";

// In the order of the page
const LINKS = [["projects", "Projects"], ["skills", "Skills"], ["experience", "Experience"], ["about", "About"], ["contact", "Contact"]];
const IDS = LINKS.map(([id]) => id);

export default function Nav() {
  const current = useCurrentSection(IDS);
  const [open, setOpen] = useState(false);
  const bar = useRef(null), toggle = useRef(null);

  // The name joins the bar once the big one has left the screen
  const [headline, setHeadline] = useState(true);
  useEffect(() => {
    const seen = new IntersectionObserver(([e]) => setHeadline(e.isIntersecting), { rootMargin: "-72px 0px 0px" });
    seen.observe(document.getElementById("headline"));
    return () => seen.disconnect();
  }, []);

  // The phone menu closes on Escape, on a click elsewhere, and when the keyboard leaves it
  useEffect(() => {
    if (!open) return;
    const key = (e) => { if (e.key === "Escape") { setOpen(false); toggle.current.focus(); } };
    const away = (e) => { if (!bar.current.contains(e.target)) setOpen(false); };
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", away);
    document.addEventListener("focusin", away);
    return () => { document.removeEventListener("keydown", key); document.removeEventListener("pointerdown", away); document.removeEventListener("focusin", away); };
  }, [open]);

  return (
    <header className={`nav${open ? " open" : ""}`} ref={bar}>
      <div className="nav-bar">
        <a className={`brand${headline ? " short" : ""}`} href="#top" aria-label={`${person.name}, back to the top`}>
          <b aria-hidden="true">{person.name[0]}</b>
          <span>{person.name}</span>
        </a>
        <button ref={toggle} className="nav-toggle" type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
          <svg viewBox="0 0 24 16" aria-hidden="true"><path d={open ? "M5 1l14 14M19 1L5 15" : "M1 3h22M1 13h22"} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" /></svg>
        </button>
        <nav id="menu" aria-label="Main">
          <ul>
            {LINKS.map(([id, label]) => (
              <li key={id}><a href={`#${id}`} aria-current={current === id ? "true" : undefined} onClick={() => setOpen(false)}>{label}</a></li>
            ))}
          </ul>
          {person.cv
            ? <a className="button main nav-cv" href={person.cv} download onClick={() => setOpen(false)}>Download CV</a>
            : <a className="button main nav-cv" href={person.links[0].url} onClick={() => setOpen(false)}>Email me</a>}
        </nav>
      </div>
    </header>
  );
}
