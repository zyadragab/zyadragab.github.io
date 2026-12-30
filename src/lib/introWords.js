/*
  The words of the intro. They are the real ones from the first screen: this reads where each of them stands,
  and gives it a place in the intro too (`from`), so it can move from one to the other and nothing jumps.
  Sizes are in CSS pixels, y is the line the letters stand on.
*/
const pen = document.createElement("canvas").getContext("2d");
const GAP = 1.02; // from one line of the name to the next, in ems

export const fontOf = (w, size) => `${w.weight} ${size}px ${w.family}`;

function read(el) {
  const s = getComputedStyle(el), size = parseFloat(s.fontSize), range = document.createRange(), out = [];
  const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) {
    for (const m of walk.currentNode.data.matchAll(/\S+/g)) {
      range.setStart(walk.currentNode, m.index);
      range.setEnd(walk.currentNode, m.index + m[0].length);
      const box = range.getBoundingClientRect();
      const w = { text: s.textTransform === "uppercase" ? m[0].toUpperCase() : m[0], weight: s.fontWeight, family: s.fontFamily, colour: s.color, spacing: (parseFloat(s.letterSpacing) || 0) / size };
      measure(w);
      const line = (w.up + w.down) * size;
      w.to = { x: box.left, y: box.top + (box.height - line) / 2 + w.up * size, size, stretch: box.width / (w.width * size) };
      out.push(w);
    }
  }
  return out;
}

// All in ems. Safari may not know letterSpacing; `stretch` makes up for it.
function measure(w) {
  pen.font = fontOf(w, 100);
  pen.letterSpacing = `${w.spacing * 100}px`;
  const m = pen.measureText(w.text);
  Object.assign(w, { width: m.width / 100, up: m.fontBoundingBoxAscent / 100, down: m.fontBoundingBoxDescent / 100, space: pen.measureText(" ").width / 100 });
}

const wide = (words) => words.reduce((sum, w, i) => sum + w.width + (i ? w.space : 0), 0);
function setLine(words, x, y, size) {
  for (const w of words) {
    w.from = { x, y, size, stretch: 1 };
    x += (w.width + w.space) * size;
  }
}

// The title over the name, like on the first screen. The name is one line, or one word per line on a phone held upright.
export function introWords(title, name) {
  const small = read(title), big = read(name);
  const lines = innerHeight > innerWidth ? big.map((w) => [w]) : [big];
  const widest = Math.max(...lines.map(wide));
  const size = Math.min((innerWidth * 0.84) / widest, (innerHeight * 0.7) / (lines.length * GAP));
  const note = Math.min(Math.max(innerWidth * 0.018, 16), 28, (innerWidth * 0.84) / wide(small));
  const capital = size * 0.86, gap = note * 1.1; // 0.86 is how high a capital is in Anton
  const x = (innerWidth - widest * size) / 2;
  const top = (innerHeight - (note + gap + capital + (lines.length - 1) * GAP * size)) / 2;
  setLine(small, x + size * 0.02, top + note, note);
  lines.forEach((line, i) => setLine(line, x, top + note + gap + capital + i * GAP * size, size));
  return [...small, ...big];
}
