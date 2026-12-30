import { useEffect } from "react";
import { idFromHash, reveal } from "./anchors.js";

// Links inside the page: scroll there, open what is folded, keep Back and shared links working
export function useAnchors() {
  useEffect(() => {
    const arrive = () => {
      const id = idFromHash(location.hash);
      if (id) reveal(id, { focus: id !== "top", arriving: true });
    };
    const click = (e) => {
      const link = e.target.closest?.('a[href^="#"]');
      if (!link || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const id = idFromHash(link.getAttribute("href"));
      const went = reveal(id);
      if (!went) return;
      e.preventDefault();
      if (went === "opened") return;
      if (location.hash !== `#${id}`) history.pushState(null, "", `#${id}`);
    };
    if (location.hash) {
      arrive();
      // The real fonts change the height of the page. Go there once more, unless the visitor has already moved.
      const moves = ["wheel", "touchstart", "keydown", "pointerdown"];
      let still = true;
      moves.forEach((m) => window.addEventListener(m, () => { still = false; }, { once: true, passive: true }));
      const hash = location.hash;
      document.fonts?.ready.then(() => { if (still && location.hash === hash && !document.querySelector("dialog[open]")) reveal(idFromHash(hash), { focus: false }); });
    }
    window.addEventListener("popstate", arrive);
    document.addEventListener("click", click);
    return () => { window.removeEventListener("popstate", arrive); document.removeEventListener("click", click); };
  }, []);
}
