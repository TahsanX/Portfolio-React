// Everything the site says about you lives here. Empty strings / empty arrays
// are skipped by the UI, so fill in only what you want shown.

export const profile = {
  first: "Tahsan",
  last: "Zahid",
  role: "Full-Stack Developer",
  status: "Open to opportunities",
  intro:
    "I build full-stack web apps with React, Node and MongoDB — from auth and data models to the interface people actually touch.",
  github: "https://github.com/TahsanX",
  linkedin: "", // e.g. "https://www.linkedin.com/in/your-handle"
  email: "", // e.g. "you@example.com" — shown as a contact channel
  resume: "/resume.pdf",
};

export const about = {
  lead: "With a passion for developing modern React web apps for commercial businesses.",
  body: "I like owning a feature end to end: designing the schema, writing the API, securing it with JWT, and shipping a responsive front end on top. Most of my work lives on GitHub, and several projects are deployed and live below.",
  // Shown as rows under the portrait. Add education here, e.g.
  // { label: "Education", value: "B.Sc. in CSE — Your University", meta: "2021 — 2025" },
  facts: [
    { label: "Role", value: "Full-Stack Developer", meta: "MERN" },
    { label: "Focus", value: "React front ends, Node / Express APIs", meta: "Web" },
  ],
};

export const projects = [
  {
    title: "Blog App",
    desc: "Microblogging app",
    link: "https://blog-app-kkof.vercel.app/",
    kind: "Live",
  },
  {
    title: "Ask Anything",
    desc: "Education platform and Q&A app",
    link: "https://github.com/TahsanX/AskAnything",
    kind: "Source",
  },
  {
    title: "Lab Equipment Management",
    desc: "Lab equipment cost and time tracking",
    link: "https://equipment-management-2k5z.onrender.com/",
    kind: "Live",
  },
  {
    title: "PassOp",
    desc: "Password management app",
    link: "https://pass-op-dusky.vercel.app/",
    kind: "Live",
  },
];

// Add your papers / research write-ups here. While this is empty the section
// shows a single "in progress" row instead.
// { title: "Paper title", venue: "Conference / journal · status", year: "2025", link: "https://..." },
export const research = [];

export const skills = [
  { group: "Frontend", items: ["HTML", "CSS", "JavaScript", "React", "Redux", "Tailwind CSS", "Bootstrap"] },
  { group: "Backend", items: ["Node", "ExpressJS", "EJS", "JWT", "JOI"] },
  { group: "Data & Tooling", items: ["MongoDB", "Cloudinary", "Git"] },
];

export const nav = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "research", label: "Research" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];
