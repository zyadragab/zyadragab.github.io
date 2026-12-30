/*
  One row per piece of work: a project, a client case, a building, a course you teach. Newest first.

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
            ground: "dark", "moss" or "light", the colour the card stands on
            art: the picture on top of the card, drawn from the work itself:
              { type: "list" }    the steps, one under the other
              { type: "chain" }   the steps, in a row that wraps
              { type: "dots", before: 47, after: 2, text: "..." }   a number that went down
              { type: "screen", alt: "..." }   the real picture
*/
export const projects = [
  {
    id: "one", name: "[Work one]", when: "[Mon YYYY]", status: "In progress",
    line: "[What it is, in one sentence.]", about: "[What it is, in two or three sentences.]", team: "[Who did it with you.]",
    steps: [["[Step]", "[who checks it]", 1], ["[Step]", "[who checks it]", 1], ["[Step]"], ["[Result]"]],
    stack: ["[Tool]", "[Tool]", "[Method]"], links: [],
    feature: {
      at: 1, ground: "dark", art: { type: "dots", before: 40, after: 4, text: "[what was counted, before and after what, on how many cases]" },
      title: "[Work one]", sub: "[What it is, for whom]", short: "[My part, in one line.]",
      problem: "[What was wrong or missing before.]", role: "[What I did myself, and who else worked on it.]",
      details: ["[How it was done, first fact.]", "[Second fact.]", "[Third fact.]"],
      note: "[What isn’t finished or measured yet.]",
    },
  },
  {
    id: "two", name: "[Work two]", when: "[Mon YYYY]",
    line: "[What it is, in one sentence.]", about: "[What it is, in two or three sentences.]",
    steps: [["[Step]", "[note]", 1], ["[Step]", "[note]", 1], ["[Step]", "[note]"], ["[Result]"]],
    numbers: [["[What was measured]", "[before]", "[after]"], ["[What was measured]", "[value]"]],
    care: "[How it was measured, and what the numbers don’t show.]",
    stack: ["[Tool]", "[Tool]"], links: [{ label: "[See it]", url: "[https://address]" }],
    feature: {
      at: 2, ground: "moss", art: { type: "list" },
      title: "[Work two]", sub: "[What it is, for whom]", short: "[My part, in one line.]",
      problem: "[What was wrong or missing before.]", role: "[What I did myself.]",
      details: ["[First fact.]", "[Second fact.]", "[Third fact.]"],
    },
  },
  {
    id: "three", name: "[Work three]", when: "[Mon YYYY]",
    line: "[What it is, in one sentence.]", about: "[What it is, in two or three sentences.]",
    steps: [["[Step]"], ["[Step]", "[note]"], ["[Result]"]],
    stack: ["[Tool]", "[Tool]"], links: [],
    feature: {
      at: 3, ground: "light", art: { type: "screen", alt: "[What the picture shows]" },
      title: "[Work three]", sub: "[What it is, for whom]", short: "[My part, in one line.]",
      problem: "[What was wrong or missing before.]", role: "[What I did myself.]",
      details: ["[First fact.]", "[Second fact.]", "[Third fact.]"],
      shot: "[What the picture shows, and where it is from.]",
    },
  },
  {
    id: "four", name: "[Work four]", when: "[Mon YYYY]",
    line: "[What it is, in one sentence.]", about: "[What it is, in two or three sentences.]",
    steps: [["[Step]"], ["[Check]", "[no? stop]", 1], ["[Step]"], [["[Side]"], ["[By side]"]], ["[Result]"]],
    stack: ["[Tool]", "[Tool]"], links: [],
    feature: {
      at: 4, ground: "dark", art: { type: "chain" },
      title: "[Work four]", sub: "[What it is, for whom]", short: "[My part, in one line.]",
      problem: "[What was wrong or missing before.]", role: "[What I did myself.]",
      details: ["[First fact.]", "[Second fact.]", "[Third fact.]"],
    },
  },
  // Without "feature": in the list "More projects"
  { id: "five", name: "[Smaller work]", when: "[YYYY]", line: "[One sentence.]", about: "[Two or three sentences.]", steps: [["[Step]"], ["[Step]"], ["[Result]"]], stack: ["[Tool]"], links: [] },
  { id: "six", name: "[Smaller work]", when: "[YYYY]", line: "[One sentence.]", about: "[Two or three sentences.]", stack: ["[Tool]"], links: [] },
];

export const featured = projects.filter((p) => p.feature).sort((a, b) => a.feature.at - b.feature.at);
