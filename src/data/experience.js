/*
  Where you worked or trained, newest first. The first three stand side by side on the line,
  the rest go in the list "Earlier". links: [address, words], for example ["#project-two", "Work two"].
*/
export const jobs = [
  { id: "job-1", when: "[Mon YYYY – now]", role: "[Position]", org: "[Company, city]", did: ["[What you did, with a result if there is one.]", "[Second thing.]"], links: [["#project-one", "[Work one]"]] },
  { id: "job-2", when: "[Mon YYYY – Mon YYYY]", role: "[Position]", org: "[Company, city]", did: ["[What you did.]", "[Second thing.]"], links: [] },
  { id: "job-3", when: "[Mon YYYY – Mon YYYY]", role: "[Position]", org: "[Company, city]", did: ["[What you did.]"], links: [["#certificate-first", "Certificate"]] },
  { id: "job-4", when: "[YYYY – YYYY]", role: "[Position]", org: "[Company, city]", did: ["[What you did.]"], links: [] },
  { id: "job-5", when: "[YYYY – YYYY]", role: "[Position]", org: "[Company, city]", did: ["[What you did.]"], links: [] },
];

// Talks, competitions, conferences, volunteering. Only what you were really at. `quote` is in your own words and optional
export const events = [
  { id: "main", name: "[Event]", role: "[Speaker, builder, visitor]", when: "[Mon YYYY]", place: "[Place]", about: "[What happened there.]", quote: "[Something you would say about it.]", links: [] },
  { id: "other", name: "[Event]", role: "[Visitor]", when: "[Mon YYYY]", place: "[Place]", about: "[What happened there.]" },
];
