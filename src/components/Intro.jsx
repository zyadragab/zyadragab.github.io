import { useEffect, useRef, useState } from "react";
import "../styles/intro.css";
import { calm } from "../lib/motion.js";
import { introWords } from "../lib/introWords.js";
import { ribbedGlass } from "../lib/ribs.js";

/*
  What a visitor sees first: the name behind the ribbed glass. It gets clear, then the glass opens on the first screen
  and the name goes to its place there. It plays once per visit, and never for a link to a certain place on the
  page (#project-one). Any tap, scroll or key opens the glass right away.
*/

// In milliseconds. The first three are the whole intro: 1.7 seconds.
const CLEARS = 750, STAYS = 350, OPENS = 600, HURRIES = 380, STILL = 1100, WAITS_FOR_FONTS = 900;

const SEEN = "intro-seen";
export function introIsDue() {
  if (location.hash) return false;
  try {
    if (sessionStorage.getItem(SEEN)) return false;
    sessionStorage.setItem(SEEN, "1");
  } catch { /* storage is blocked: play it */ }
  return true;
}

const between = (n) => Math.min(1, Math.max(0, n));
const ease = (n) => (n < 0.5 ? 4 * n ** 3 : 1 - (-2 * n + 2) ** 3 / 2);
// From left to right: the last rib starts when `lag` of the time has gone
const wave = (n, lag) => (at) => ease(between((n - at * lag) / (1 - lag)));

export default function Intro({ onDone }) {
  const canvas = useRef(null), skip = useRef(null);
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    let draw, frame, timer, off = false, ready = false;
    let now = 0, last = 0, openAt = CLEARS + STAYS, opens = OPENS, opened = false;

    // The intro is only decoration. If it can't be drawn (a window without a size, for one), the page opens without it.
    const orLeave = (work) => (...given) => {
      try { work(...given); } catch { onDone(); }
    };

    const show = () => {
      if (calm()) return draw(() => 1, () => 0, { seen: 0 });
      const n = opened ? between((now - openAt) / opens) : 0;
      // Someone who skips early sees broken words. The whole ones fade in over them.
      const seen = !opened ? 0 : openAt < CLEARS ? between(n * 3) : 1;
      draw(wave(between(now / CLEARS), 0.45), wave(n, 0.4), { seen, at: ease(n) });
    };
    // Only the glass until the fonts are here
    const fit = orLeave(() => {
      const page = (selector) => document.querySelector(selector);
      draw = ribbedGlass(canvas.current, ready ? introWords(page(".hero-title"), page("#headline")) : []);
      show();
    });
    const tick = orLeave((time) => {
      now += Math.min(time - (last || time), 50); // a slow moment makes it wait, not jump
      last = time;
      if (!opened && now >= openAt) { opened = true; setOpening(true); }
      if (opened && now >= openAt + opens) return onDone();
      show();
      frame = requestAnimationFrame(tick);
    });
    skip.current = () => {
      if (calm()) onDone(); // with less movement asked for, the name stands still and then the page is there
      else if (now < openAt) { openAt = now; opens = HURRIES; }
    };

    window.scrollTo({ top: 0, behavior: "instant" });
    fit();
    const font = (name, weight) => document.fonts.load(`${weight} 20px ${name}`, "Aa");
    const late = new Promise((go) => setTimeout(go, WAITS_FOR_FONTS));
    Promise.race([Promise.allSettled([font("Anton", 400), font("Manrope", 700)]), late]).then(() => {
      if (off) return;
      ready = true;
      fit();
      if (calm()) timer = setTimeout(onDone, STILL);
      else frame = requestAnimationFrame(tick);
    });

    const hurry = () => skip.current();
    const moves = ["wheel", "touchmove", "keydown"];
    moves.forEach((m) => window.addEventListener(m, hurry, { passive: true }));
    window.addEventListener("resize", fit);
    return () => {
      off = true;
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      moves.forEach((m) => window.removeEventListener(m, hurry));
      window.removeEventListener("resize", fit);
    };
  }, []);

  return (
    <div className={`intro${opening ? " opening" : ""}`} onClick={() => skip.current()}>
      <canvas ref={canvas} aria-hidden="true" />
      <button className="button" type="button">Skip intro</button>
    </div>
  );
}
