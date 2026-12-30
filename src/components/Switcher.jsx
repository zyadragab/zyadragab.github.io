import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import "../styles/switcher.css";
import { useWide } from "../lib/useWide.js";

/*
  Several things in the place of one, so nobody has to scroll back to open the next.

  On a wide screen the buttons stay where they are and only the content changes. One item is always open.
    look "side"  buttons in a column, content beside them (the smaller projects)
    look "top"   buttons in a row, content under them (the four years)
  On a phone it is a list. Opening one closes the other, and its button stays in sight while you read.

  items: { id, anchor, title, line, when, body }. `anchor` is the id a link inside the page can point to.
*/
export default function Switcher({ items, look, heading: Heading = "h4" }) {
  const wide = useWide();
  const [chosen, setChosen] = useState("");
  const root = useRef(null);
  const open = chosen || (wide ? items[0].id : "");

  // A link to something in here asks for it with this event (lib/anchors.js)
  useEffect(() => {
    const el = root.current;
    const unfold = (e) => { const id = e.target.closest("[data-item]")?.dataset.item; if (id) flushSync(() => setChosen(id)); };
    el.addEventListener("unfold", unfold);
    return () => el.removeEventListener("unfold", unfold);
  }, []);

  // Keep the pressed button under the finger when an item above it closes.
  // The item is measured, not the button: an open button can be pinned to the top of the screen.
  const press = (e, id) => {
    const top = e.currentTarget.getBoundingClientRect().top, item = e.currentTarget.closest(".switch-item");
    flushSync(() => setChosen(!wide && id === open ? "" : id));
    if (!wide) window.scrollBy({ top: item.getBoundingClientRect().top - top, behavior: "instant" });
  };

  return (
    <div className={`switcher ${look}`} ref={root} style={{ "--n": items.length }}>
      {items.map((it) => (
        <div key={it.id} className="switch-item" data-item={it.id}>
          <Heading className="switch-head">
            <button type="button" id={it.anchor} aria-expanded={it.id === open} aria-controls={`${it.anchor}-panel`} onClick={(e) => press(e, it.id)}>
              <b>{it.title}</b>
              <span className="switch-when">{it.when}</span>
              <span className="switch-line">{it.line}</span>
              <i aria-hidden="true" />
            </button>
          </Heading>
          <div className="switch-panel" id={`${it.anchor}-panel`} role="region" aria-labelledby={it.anchor} hidden={it.id !== open}>
            {it.body}
          </div>
        </div>
      ))}
    </div>
  );
}
