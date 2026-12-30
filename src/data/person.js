/*
  Who this is. Everything in [square brackets] is a gap to fill with a fact from FACTS.md.
  `npm run check` lists the gaps that are left, so an unfinished sentence can't go online.
*/
export const person = {
  name: "[First Middle Last]",
  title: "[Role] | [Focus]", // over the name, short
  intro: "[One sentence: who you are, what you make or do, and for whom.]",
  open: "[Open to: the kind of work or contact you want]", // the pill at the top. null hides it
  cv: "cv/CV.pdf", // public/cv/CV.pdf

  // The first one is the main way to reach you. icon is a name in Icon.jsx
  links: [
    { icon: "gmail", label: "Email", detail: "[name@example.com]", url: "mailto:[name@example.com]" },
    { icon: "linkedin", label: "LinkedIn", detail: "[in/your-name]", url: "[https://www.linkedin.com/in/your-name/]" },
  ],

  // Three things that are true today, beside the intro. href is optional
  now: [
    { label: "Working on", title: "[Current work]", sub: "[What it is, in one line]", href: "#project-one" },
    { label: "Latest finished", title: "[Latest finished work]", sub: "[What it is, in one line]", href: "#project-two" },
    { label: "Based at", title: "[Company, school or city]", sub: "[Position there]" },
  ],

  // Four numbers somebody can check. No "100% satisfaction"
  facts: [
    ["[0]", "[what is counted]"],
    ["[0]", "[what is counted]"],
    ["[0]", "[what is counted]"],
    ["[0]", "[what is counted]"],
  ],

  // How you work, in one sentence cut in two. The second half is shown quieter
  belief: ["[I do this,]", "[and I do it this way.]"],

  projects: { heading: "Projects", text: "[What these are, and what somebody finds when they open one.]" },
  skills: { heading: "Skills", text: "Each group is split by where I used it, so you can check it against the work above.", used: "Used in my work", learned: "From courses, training and self-study" },

  // About me. One string per paragraph, two are enough
  about: ["[How you came to this work.]", "[What you have done since, and where you want to go.]"],
  side: [
    { title: "Education", strong: "[Degree]", text: "[School, years]" },
    { title: "Focus right now", text: "[What you are working on or looking for]" },
  ],

  contact: { heading: "Let’s connect.", goal: "[What you are looking for, in one sentence.]", invitation: "[An open invitation to write, in one or two sentences.]" },
};
