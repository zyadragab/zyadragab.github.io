import { useState } from "react";
import "../styles/contact.css";
import { person } from "../data/person.js";
import Icon from "../components/Icon.jsx";

const [mail, ...others] = person.links;

export default function Contact() {
  const [copied, setCopied] = useState("");
  const copy = () => navigator.clipboard.writeText(mail.detail).then(() => setCopied("Copied"), () => setCopied("Select it and copy"));
  return (
    <section className="contact glass section" id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <h2 id="contact-title">{person.contact.heading}</h2>
        <div className="contact-text">
          <p>{person.contact.goal}</p>
          <p>{person.contact.invitation}</p>
        </div>
        <div className="address">
          <a href={mail.url}>{mail.detail}</a>
          <button type="button" onClick={copy} onBlur={() => setCopied("")}><span aria-live="polite">{copied || "Copy"}</span><span className="sr"> the email address</span></button>
        </div>
        <ul className="contact-links">
          <li><a className="button main" href={mail.url}>Email me</a></li>
          {others.map((l) => <li key={l.label}><a className="button" href={l.url} target="_blank" rel="noreferrer"><Icon name={l.icon} />{l.label}</a></li>)}
          {person.cv && <li><a className="button" href={person.cv} download>Download my CV</a></li>}
        </ul>
      </div>
    </section>
  );
}
