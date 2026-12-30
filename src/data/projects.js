/*
  Empty for now, on purpose: the page shows person.projects.empty instead. The first project added here replaces it.
  One row per project, newest first.

  line      one sentence, shown in the closed row
  about     what it is, in your words
  team      who did it with you. Say it when you didn't do it alone
  numbers   [label, value] or [label, before, after, technical name]
  care      how to read the numbers: what was measured, on how much, and what they don't show
  steps     how it works: [step, note]. A third value of 1 marks a check that can stop it (stop sign).
            A list inside the list means those steps run side by side.
  links     { label, url }
  feature   only the work with a big card, in the order of `at` (four look best):
            title, sub, short (your part, in one line), problem, role (your part, in full), details (how it was done),
            note (what isn't measured or finished), shot (caption of a real picture, public/projects/<id>.webp, 1200 x 750)
            ground: "card", "raised" or "light", the colour the card stands on
            art: the picture on top of the card, drawn from the work itself:
              { type: "list" }    the steps, one under the other
              { type: "chain" }   the steps, in a row that wraps
              { type: "dots", before: 47, after: 2, text: "..." }   a number that went down
              { type: "screen", alt: "..." }   the real picture

  An example, to copy out of this comment:
  {
    id: "rag", name: "...", when: "Aug 2026", line: "...", about: "...", team: "...",
    steps: [["Question"], ["Search"], ["Found?", "no? say so", 1], ["Answer"]],
    stack: ["FastAPI", "ChromaDB"], links: [{ label: "Code", url: "https://..." }],
    feature: { at: 1, ground: "card", art: { type: "list" }, title: "...", sub: "...", short: "...", problem: "...", role: "...", details: ["...", "..."] },
  },
*/
export const projects = [];

export const featured = projects.filter((p) => p.feature).sort((a, b) => a.feature.at - b.feature.at);
