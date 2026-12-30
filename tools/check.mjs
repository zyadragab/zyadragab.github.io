/*
  Run before every build:   npm run check
  Stops when something is unfinished: a gap in [square brackets], a link to something that isn't on the page, a missing file.
*/
import fs from "node:fs";
import { person } from "../src/data/person.js";
import { projects } from "../src/data/projects.js";
import { events, jobs } from "../src/data/experience.js";
import { chapters } from "../src/data/journey.js";
import { areas } from "../src/data/skills.js";
import { certificates } from "../src/data/certificates.js";

const root = new URL("..", import.meta.url), problems = [];
const there = (path) => fs.existsSync(new URL(`public/${path}`, root));
const gap = /\[[^\]]+\]/;

const all = { person, projects, jobs, events, chapters, areas, certificates };
(function look(x, where) {
  if (typeof x === "string") { if (gap.test(x)) problems.push(`gap      ${where}: ${x}`); }
  else if (x && typeof x === "object") for (const [k, v] of Object.entries(x)) look(v, `${where}.${k}`);
})(all, "data");
if (gap.test(fs.readFileSync(new URL("index.html", root), "utf8"))) problems.push("gap      index.html still has [square brackets]");

const ids = new Set(["top", "projects", "more-projects", "experience", "earlier", "events", "skills", "about", "journey", "certificates", "contact",
  ...projects.map((p) => `project-${p.id}`), ...jobs.map((j) => j.id), ...events.map((e) => `event-${e.id}`), ...certificates.map((c) => `certificate-${c.id}`),
  ...chapters.flatMap((c) => [`chapter-${c.id}`, ...c.moments.map((m) => `moment-${m.id}`)])]);
for (const l of [...person.links, ...projects.flatMap((p) => p.links || [])]) if (!/^(https:\/\/|mailto:)\S+$/.test(l.url)) problems.push(`address  ${l.label}: ${l.url}`);
const links = [...person.now.map((n) => n.href), ...[...jobs, ...events, ...chapters.flatMap((c) => c.moments)].flatMap((x) => (x.links || []).map(([href]) => href))];
for (const href of links) if (href?.startsWith("#") && !ids.has(href.slice(1))) problems.push(`link     ${href} leads nowhere`);

if (person.cv && !there(person.cv)) problems.push(`missing  public/${person.cv}`);
if (!there("preview.jpg")) problems.push("missing  public/preview.jpg, the picture for shared links");
for (const p of projects) if ((p.feature?.shot || p.feature?.art.type === "screen") && !there(`projects/${p.id}.webp`)) problems.push(`missing  public/projects/${p.id}.webp`);
for (const c of certificates) if (!there(`certificates/${c.id}.jpg`)) problems.push(`missing  public/certificates/${c.id}.jpg`);

for (const p of projects) if (p.feature?.art.type === "field") for (const n of [p.feature.art.wide, p.feature.art.narrow]) if (p.feature.art.before % n) problems.push(`picture  ${p.id}: ${n} dots in a row don't divide ${p.feature.art.before}`);

console.log(problems.length ? `${problems.length} things to finish:\n  ${problems.join("\n  ")}` : "Complete: no gaps, every link leads somewhere, every file is there.");
process.exit(problems.length ? 1 : 0);
