/*
  The ribbed glass of the page, drawn on a canvas so that it can do what glass does: bend what is behind it, and open.
  Every rib is a slice of the picture. Through a rib you see more than the rib's own width, pressed together,
  so words behind it come apart. When a rib is clear it shows its own slice, and the words are whole.
*/
import { fontOf } from "./introWords.js";

const BEND = 5;   // how many extra rib widths are pressed into one rib
const LIFT = 46;  // every second rib shows the light a little higher, as in .glass

const token = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

function layer(width, height) {
  const canvas = Object.assign(document.createElement("canvas"), { width, height });
  return [canvas, canvas.getContext("2d")];
}

// A soft light: an ellipse that fades out. Colours are [r, g, b].
function light(c, x, y, rx, ry, near, far) {
  const g = c.createRadialGradient(0, 0, 0, 0, 0, 1);
  g.addColorStop(0, `rgb(${near})`);
  g.addColorStop(0.5, `rgb(${far})`);
  g.addColorStop(1, `rgba(${far}, 0)`);
  c.save();
  c.translate(x, y);
  c.scale(rx, ry);
  c.fillStyle = g;
  c.fillRect(-1, -1, 2, 2);
  c.restore();
}

// Puts the words down between their two places: 0 is in the intro, 1 is on the page
function write(c, words, at, dpr, shift = 0) {
  c.save();
  for (const w of words) {
    const mix = (key) => w.from[key] + (w.to[key] - w.from[key]) * at;
    c.setTransform(dpr * mix("stretch"), 0, 0, dpr, shift + dpr * mix("x"), dpr * mix("y"));
    c.font = fontOf(w, mix("size"));
    c.letterSpacing = `${w.spacing * mix("size")}px`;
    c.fillStyle = w.colour;
    c.fillText(w.text, 0, 0);
  }
  c.restore();
}

/*
  Prepares the picture for the size the canvas has now, with the words from introWords.js behind the glass.
  Returns draw(clear, open, away). The first two are functions that give a number from 0 to 1 for a rib, by its
  place from 0 to 1. `away` is for the words: how far they are on the way to the page, and how visible in front of the glass.
*/
export function ribbedGlass(canvas, words) {
  const box = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = canvas.width = Math.round(box.width * dpr);
  const h = canvas.height = Math.round(box.height * dpr);
  const count = Math.max(8, Math.round(box.width / (box.width < 600 ? 22 : 30)));
  const edge = (i) => Math.round((i * w) / count);
  const pad = Math.ceil(((BEND + 1) * w) / count);

  // The shadow that makes one rib round
  const [rib, r] = layer(64, 1);
  const g = r.createLinearGradient(0, 0, 64, 0);
  [[0, 0.62], [0.36, 0.2], [0.74, 0], [1, 0.46]].forEach(([at, dark]) => g.addColorStop(at, `rgba(0, 0, 0, ${dark})`));
  r.fillStyle = g;
  r.fillRect(0, 0, 64, 1);

  // The light behind the glass, already seen through the ribs
  const [glow, gl] = layer(w, h);
  gl.fillStyle = token("--card");
  gl.fillRect(0, 0, w, h);
  light(gl, w * 0.97, h * 0.02, w * 0.62, h * 0.62, [125, 106, 89], [58, 45, 36]);
  light(gl, w * 0.02, h * 0.86, w * 0.5, h * 0.42, [87, 71, 58], [42, 33, 27]);
  const [back, b] = layer(w, h);
  for (let i = 0; i < count; i++) {
    const x = edge(i), rw = edge(i + 1) - x, lift = i % 2 ? LIFT * dpr : 0;
    b.drawImage(glow, x, 0, rw, h, x, -lift, rw, h + lift);
    b.drawImage(rib, x, 0, rw, h);
  }

  // The words, with room on both sides for the ribs at the edges to look past the screen
  const [behind, t] = layer(w + 2 * pad, h);
  write(t, words, 0, dpr, pad);

  const c = canvas.getContext("2d");
  const turned = token("--raised");
  return function draw(clear, open, away) {
    c.clearRect(0, 0, w, h);
    for (let i = 0; i < count; i++) {
      const at = i / (count - 1), bent = 1 - clear(at), gone = open(at);
      if (gone >= 1) continue;
      const x = edge(i), rw = edge(i + 1) - x;
      // An opening rib turns like the slat of a blind: narrower, around its own middle
      const dw = rw * (1 - gone), dx = x + (rw - dw) / 2;
      c.drawImage(back, x, 0, rw, h, dx, 0, dw, h);
      const see = rw * (1 + bent * BEND);
      c.globalAlpha = Math.min(1, (1 - bent) * 1.6 + 0.25) * (1 - away.seen);
      if (away.seen < 1) c.drawImage(behind, pad + x + (rw - see) / 2, 0, see, h, dx, 0, dw, h);
      c.globalAlpha = bent;
      if (bent) c.drawImage(rib, dx, 0, dw, h);
      if (gone) {
        c.globalAlpha = gone;
        c.fillStyle = turned;
        c.fillRect(dx, 0, dw, h);
      }
      c.globalAlpha = 1;
    }
    if (!away.seen) return;
    c.globalAlpha = away.seen;
    write(c, words, away.at, dpr);
    c.globalAlpha = 1;
  };
}
