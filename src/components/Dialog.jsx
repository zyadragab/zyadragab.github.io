import { useImperativeHandle, useRef } from "react";
import "../styles/dialog.css";
import Icon from "./Icon.jsx";

/*
  A window over the page, for one of several things. The bar with its name stays in sight: it goes to the
  one before and the one after, so nobody has to close it to open the next. The arrow keys do the same.
  Escape, the cross and a click outside close it, and focus goes back by itself.
*/
export default function Dialog({ ref, id, noun, at, count, onMove, title, sub, children }) {
  const box = useRef(null), name = useRef(null);
  useImperativeHandle(ref, () => ({ open: () => { box.current.showModal(); box.current.scrollTop = 0; name.current.focus(); } }), []);
  const close = () => box.current.close();
  const move = (by) => { onMove((at + by + count) % count); box.current.scrollTop = 0; };
  const keys = (e) => {
    const by = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (by && !e.altKey && !e.ctrlKey && !e.metaKey) { e.preventDefault(); move(by); }
  };
  return (
    <dialog ref={box} className="dialog" aria-labelledby={id} onKeyDown={keys} onClick={(e) => e.target === box.current && close()}>
      <div className="dialog-page">
        <div className="dialog-bar">
          <h2 id={id} ref={name} tabIndex={-1}>{title}</h2>
          <p aria-live="polite"><span className="sr">{noun} </span>{at + 1} of {count}<span className="sr">, {title}</span></p>
          <button type="button" onClick={() => move(-1)} aria-label={`Previous ${noun.toLowerCase()}`}><Icon name="back" /></button>
          <button type="button" onClick={() => move(1)} aria-label={`Next ${noun.toLowerCase()}`}><Icon name="next" /></button>
          <button type="button" className="dialog-close" onClick={close} aria-label="Close"><Icon name="close" /></button>
        </div>
        {sub && <p className="dialog-sub">{sub}</p>}
        {children}
      </div>
    </dialog>
  );
}
