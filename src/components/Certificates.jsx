import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import "../styles/certificates.css";
import { certificates } from "../data/certificates.js";
import Dialog from "./Dialog.jsx";
import Icon from "./Icon.jsx";

const picture = (c) => `certificates/${c.id}.jpg`;

// The pictures are only downloaded when somebody opens one
export default function Certificates() {
  const paper = useRef(null), list = useRef(null);
  const [at, setAt] = useState(0);
  const [opened, setOpened] = useState(false);
  const c = certificates[at];
  const show = (i) => { flushSync(() => { setAt(i); setOpened(true); }); paper.current.open(); };

  // A "Certificate" link anywhere on the page opens it right there (lib/anchors.js)
  useEffect(() => {
    const el = list.current;
    const unfold = (e) => { const i = certificates.findIndex((x) => `certificate-${x.id}` === e.target.id); if (i >= 0) { e.preventDefault(); show(i); } };
    el.addEventListener("unfold", unfold);
    return () => el.removeEventListener("unfold", unfold);
  }, []);

  return (
    <>
      <div className="certificates-head">
        <h3 className="sub" id="certificates">Certificates</h3>
        <button type="button" className="button solid" onClick={() => show(0)} aria-haspopup="dialog"><Icon name="view" />Browse all {certificates.length}</button>
      </div>
      <ul className="certificates" ref={list}>
        {certificates.map((x, i) => (
          <li key={x.id}>
            <button type="button" id={`certificate-${x.id}`} onClick={() => show(i)} aria-haspopup="dialog">
              <span className="certificate-text">
                <b>{x.name}</b>
                <span>{x.by}, {x.when}{x.hours ? `, ${x.hours} hours` : ""}{x.note ? `, ${x.note}` : ""}</span>
              </span>
              <span className="certificate-view"><Icon name="view" />View</span>
            </button>
          </li>
        ))}
      </ul>
      <Dialog ref={paper} id="certificate-title" noun="Certificate" at={at} count={certificates.length} onMove={setAt} title={c.name} sub={`${c.by}, ${c.when}`}>
        {opened && <img className="paper" key={c.id} src={picture(c)} alt={`Certificate: ${c.name}, ${c.by}`} />}
        <p className="links">
          <a href={picture(c)} target="_blank" rel="noreferrer">Open full size</a>
          {c.verify && <a href={c.verify} target="_blank" rel="noreferrer">Verify it</a>}
        </p>
      </Dialog>
    </>
  );
}
