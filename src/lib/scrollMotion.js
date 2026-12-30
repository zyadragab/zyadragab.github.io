import { useEffect } from "react";
import { calm } from "./motion.js";

/*
  Everything that moves while the page scrolls. It is all in this file, and it only touches what is already on the page.

  To switch it off, set ON to false. It is also off for visitors who ask their device for less movement.
  Off means the page is exactly what it is without this file: nothing here is in the styles or the components,
  and what an animation needs is taken away again when it ends.
*/
const ON = true;

const EASE = "cubic-bezier(0.2, 0.7, 0.2, 1)";
const NEXT = 60, MOST = 5; // things that arrive together start this many milliseconds apart, up to so many of them

// What moves, and how. Every one plays once, when it comes on the screen.
const MOVES = [
  [".section-head h2, .sub, .contact h2, .belief p", ribs],
  [".section-head p, .about-text p, .about-side section, .area, .certificates li, .events article, .contact-text p, .address, .contact-links", rise],
  [".card", card],
  [".timeline > li", place],
  [".switcher", fade], // its buttons stick to the top on a phone, so it must not move
];

function fade(el, delay) {
  return [el.animate({ opacity: [0, 1] }, { duration: 420, delay, easing: "ease-out", fill: "backwards" })];
}

function rise(el, delay) {
  return [el.animate({ opacity: [0, 1], transform: ["translateY(20px)", "none"] }, { duration: 480, delay, easing: EASE, fill: "backwards" })];
}

// A heading opens like the ribbed glass of the intro. A browser that can't do it shows the heading right away.
const OPEN = "--rib-open";
function ribs(el, delay) {
  const wide = innerWidth < 600 ? 22 : 30;
  const mask = `repeating-linear-gradient(90deg, #000 0 var(${OPEN}), transparent var(${OPEN}) ${wide}px)`;
  el.style.setProperty("-webkit-mask-image", mask);
  el.style.setProperty("mask-image", mask);
  return [el.animate({ [OPEN]: ["0px", `${wide}px`] }, { duration: 620, delay, easing: "cubic-bezier(0.3, 0.1, 0.3, 1)", fill: "backwards" })];
}

// A project card, and then what its picture says: the steps in their order, the wrong comments going out
function card(el, delay) {
  const steps = [...el.querySelectorAll(".art .steps > li")].map((li, i) =>
    li.animate({ opacity: [0, 1] }, { duration: 260, delay: delay + 200 + i * 70, easing: "ease-out", fill: "backwards" }));
  const lit = el.querySelector(".dots .on");
  const dots = lit ? [...el.querySelectorAll(".dots i:not(.on)")].map((dot, i, all) =>
    dot.animate({ backgroundColor: [getComputedStyle(lit).backgroundColor, getComputedStyle(dot).backgroundColor] }, { duration: 200, delay: delay + 420 + (all.length - i) * 13, fill: "backwards" })) : [];
  return [...rise(el, delay), ...steps, ...dots];
}

// One place on the timeline. Its piece of the line is drawn to the next one: across, or down on a phone.
function place(el, delay) {
  const from = matchMedia("(min-width: 900px)").matches ? "inset(0 100% 0 0)" : "inset(0 0 100% 0)";
  const line = el.animate({ clipPath: [from, "inset(0)"] }, { duration: 520, delay: delay + 160, easing: "ease-in-out", fill: "backwards", pseudoElement: "::before" });
  return [...rise(el, delay), line];
}

/*
  The light in the glass moves a little between the ribs as the glass passes by. Every second rib is one layer
  (.glass::after), 46px taller than the glass. At the top of the page, and at the end of it, it stands where it always does.
*/
function drift(el, passed) {
  const move = el.animate({ transform: ["none", "translateY(-46px)"] }, { duration: 1000, fill: "both", pseudoElement: "::after" });
  move.pause();
  let frame = 0;
  const follow = () => {
    frame = 0;
    const box = el.getBoundingClientRect();
    if (box.bottom > 0 && box.top < innerHeight) move.currentTime = 1000 * Math.min(1, Math.max(0, passed(box)));
  };
  const ask = () => { frame ||= requestAnimationFrame(follow); };
  follow();
  addEventListener("scroll", ask, { passive: true });
  addEventListener("resize", ask);
  return () => { removeEventListener("scroll", ask); removeEventListener("resize", ask); cancelAnimationFrame(frame); move.cancel(); };
}

function start() {
  try { CSS.registerProperty({ name: OPEN, syntax: "<length>", inherits: false, initialValue: "100px" }); } catch { /* it is there already, or not known here */ }

  const waiting = new Map(), playing = new Map(); // element to its move, element to its animations

  // What is on the screen already stays as it is. The rest waits, out of sight, until it is scrolled to.
  for (const [what, move] of MOVES) {
    for (const el of document.querySelectorAll(what)) if (el.getBoundingClientRect().top > innerHeight) waiting.set(el, move);
  }
  for (const el of waiting.keys()) el.style.opacity = "0";

  const clean = (el) => {
    for (const p of ["opacity", "mask-image", "-webkit-mask-image"]) el.style.removeProperty(p);
    if (!el.getAttribute("style")) el.removeAttribute("style");
  };
  // Shows an element as it is without any of this
  const rest = (el) => {
    if (!waiting.delete(el) && !playing.has(el)) return;
    seen.unobserve(el);
    playing.get(el)?.forEach((a) => a.cancel());
    playing.delete(el);
    clean(el);
  };
  const play = (el, delay) => {
    const move = waiting.get(el);
    waiting.delete(el);
    seen.unobserve(el);
    clean(el);
    const all = move(el, delay);
    playing.set(el, all);
    Promise.all(all.map((a) => a.finished)).then(() => rest(el), () => {});
  };

  // The room above the screen counts too, so nothing stays hidden when somebody jumps over it
  const seen = new IntersectionObserver((entries) => {
    const here = entries.filter((e) => e.isIntersecting && waiting.has(e.target));
    const on = here.filter((e) => e.boundingClientRect.bottom > 0);
    here.filter((e) => !on.includes(e)).forEach((e) => rest(e.target));
    on.forEach((e, i) => play(e.target, Math.min(i, MOST) * NEXT));
  }, { rootMargin: "1000000px 0px -5% 0px" });
  for (const el of waiting.keys()) seen.observe(el);

  // What a link goes to, and what the keyboard reaches, must be there and stand still
  const settle = (e) => { for (const el of [...waiting.keys(), ...playing.keys()]) if (el.contains(e.target)) rest(el); };
  const settleAll = () => [...waiting.keys(), ...playing.keys()].forEach(rest);
  document.addEventListener("unfold", settle, true); // sent by reveal() in anchors.js, before it scrolls
  document.addEventListener("focusin", settle);
  addEventListener("beforeprint", settleAll);

  const glass = [
    drift(document.querySelector(".hero"), (box) => -box.top / box.height),
    drift(document.querySelector(".contact"), (box) => (box.bottom - innerHeight) / box.height),
  ];

  return () => {
    settleAll();
    seen.disconnect();
    document.removeEventListener("unfold", settle, true);
    document.removeEventListener("focusin", settle);
    removeEventListener("beforeprint", settleAll);
    glass.forEach((stop) => stop());
  };
}

export function useScrollMotion() {
  useEffect(() => {
    if (!ON || !Element.prototype.animate) return;
    const less = matchMedia("(prefers-reduced-motion: reduce)");
    let stop = calm() ? null : start();
    const change = () => { if (calm()) { stop?.(); stop = null; } };
    less.addEventListener("change", change);
    return () => { less.removeEventListener("change", change); stop?.(); };
  }, []);
}
