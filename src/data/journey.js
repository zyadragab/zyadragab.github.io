/*
  How you got here, oldest first, in three to five chapters. A student has years, somebody with a long
  career has periods: "Learning the trade", "Leading a team". Each one is a tab.
*/
export const chapters = [
  { id: "1", title: "[Chapter one]", span: "[YYYY – YYYY]", short: "[This time in one sentence.]", moments: [
    { id: "m1", when: "[YYYY]", title: "[What happened]", text: "[One or two sentences.]" },
    { id: "m2", when: "[YYYY]", title: "[What happened]", text: "[One or two sentences.]" },
    { id: "m3", when: "[YYYY]", title: "[What happened]", text: "[One or two sentences.]" },
  ] },
  { id: "2", title: "[Chapter two]", span: "[YYYY – YYYY]", short: "[This time in one sentence.]", moments: [
    { id: "m4", when: "[YYYY]", title: "[What happened]", text: "[One or two sentences.]", links: [["#project-two", "Project"]] },
    { id: "m5", when: "[YYYY]", title: "[What happened]", text: "[One or two sentences.]", links: [["#certificate-first", "Certificate"]] },
  ] },
  { id: "3", title: "[Chapter three]", span: "[YYYY – now]", short: "[This time in one sentence.]", moments: [
    { id: "m6", when: "[YYYY]", title: "[What happened]", text: "[One or two sentences.]", links: [["#project-one", "Project"]] },
  ] },
];
