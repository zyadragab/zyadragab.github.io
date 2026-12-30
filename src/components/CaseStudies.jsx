import { useImperativeHandle, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { featured } from "../data/projects.js";
import CaseStudy from "./CaseStudy.jsx";
import Dialog from "./Dialog.jsx";

// One window for all the big projects
export default function CaseStudies({ ref }) {
  const [at, setAt] = useState(0);
  const box = useRef(null), p = featured[at];
  useImperativeHandle(ref, () => ({ open: (id) => { flushSync(() => setAt(featured.findIndex((f) => f.id === id))); box.current.open(); } }), []);
  return (
    <Dialog ref={box} id="case-title" noun="Case study" at={at} count={featured.length} onMove={setAt} title={p.feature.title} sub={p.feature.sub}>
      <CaseStudy key={p.id} project={p} />
    </Dialog>
  );
}
