import { certificates } from "./certificates.js";
import { projects } from "./projects.js";

const github = "https://github.com/zyadragab";
const hours = certificates.reduce((sum, c) => sum + (c.hours || 0), 0);

// Who this is. `npm run check` lists unfinished parts, so a gap in [square brackets] can't go online.
export const person = {
  name: "Zyad Ragab Ali",
  title: "Junior AI Engineer | GenAI & Agentic AI", // over the name, short
  intro: "Computer Science student majoring in Artificial Intelligence. I build RAG assistants, AI agents and end-\u2060to-\u2060end machine learning projects.",
  // \u2060 is an invisible joiner: it keeps "end-to-end" on one line
  open: null, // the pill at the top, for example "Open to an internship, summer 2027". null hides it
  cv: null, // "cv/Zyad-Ragab-Ali-CV.pdf" when public/cv/ has the file. null hides every CV button

  // The first one is the main way to reach Zyad. icon is a name in Icon.jsx
  links: [
    { icon: "gmail", label: "Email", detail: "zyadragab07@gmail.com", url: "mailto:zyadragab07@gmail.com" },
    { icon: "kaggle", label: "Kaggle", detail: "zyadragabb", url: "https://www.kaggle.com/zyadragabb" },
    { icon: "linkedin", label: "LinkedIn", detail: "in/zyad-ragab", url: "https://www.linkedin.com/in/zyad-ragab/" },
    { icon: "github", label: "GitHub", detail: "zyadragab", url: github },
  ],

  // Three things that are true today, beside the intro. href is optional
  now: [
    { label: "Learning now", title: "Generative & agentic AI", sub: "DEPI x EYouth, system developer track", href: "#job-depi" },
    { label: "Latest training finished", title: "Backend with Node.js", sub: "TechTrek, 64 hours, September 2026", href: "#job-techtrek" },
    { label: "Studying at", title: "Benha National University", sub: "Bachelor of Computer Science, final year" },
  ],

  // Four numbers somebody can check. The first three are counted from projects.js and certificates.js
  facts: [
    [String(projects.length), "projects on this page"],
    [String(certificates.length), "certificates on this page"],
    [String(hours), "hours of certified training"],
    ["2027", "expected graduation"],
  ],

  // How Zyad works, in one sentence cut in two. The second half is shown quieter
  belief: ["I build AI systems,", "not just AI demos."],

  projects: {
    heading: "Projects",
    text: "Open a case study for the problem, what I did, and what the numbers do and don’t show.",
    // Shown while projects.js is empty
    empty: { title: "Case studies are coming soon.", text: "Until then, the code is on my GitHub: a RAG learning assistant, and machine learning projects on fraud detection, credit risk, breast cancer and student grades.", link: ["See my code on GitHub", github] },
  },
  skills: { heading: "Technical skills", text: "Each group is split by where I used the tool, so you can check it against the projects above.", used: "Used in my projects", learned: "From courses, training and self-study" },

  // About me. One string per paragraph
  about: [
    "I’m Zyad, a Computer Science student in Egypt, majoring in Artificial Intelligence. Data came first for me: I wanted to know what the numbers say about the business behind them, and looking for the answer took me to machine learning.",
    "Since then I’ve worked on machine learning models, computer vision and NLP projects, RAG systems and AI agents. Training in backend development with Node.js showed me how a complete system is designed and connected, and I believe a good AI engineer needs that foundation too. My goal is to bring data, AI and software engineering together in systems that solve real problems.",
  ],
  side: [
    { title: "Education", strong: "Bachelor of Computer Science", text: "Benha National University, 2023 to 2027 (expected)" },
    { title: "Focus right now", text: "Generative and agentic AI, and this semester’s big data analytics, data mining, computer vision and deep learning." },
  ],

  contact: { heading: "Let’s connect.", goal: "I’m working towards becoming an AI/ML engineer who builds intelligent systems, and I graduate in 2027.", invitation: "Have an opportunity, a project to discuss, or a question about my work? I’d be happy to hear from you." },
};
