// Everything the site says about you lives here. Empty strings / empty arrays
// are skipped by the UI, so fill in only what you want shown.

export const profile = {
  first: "Tahsan",
  last: "Zahid",
  role: "Software Engineer",
  roles: ["Software Engineer", "AI Engineer", "Research Enthusiast"],
  intro:
    "I build full-stack web apps with React, Node and MongoDB — from auth and data models to the interface people actually touch.",
  github: "https://github.com/TahsanX",
  linkedin: "", // e.g. "https://www.linkedin.com/in/your-handle"
  email: "", // e.g. "you@example.com" — shown as a contact channel
  resume: "/resume.pdf",
};

export const about = {
  lead: "",
  body: "I like owning a feature end to end: designing the schema, writing the API, securing it with JWT, and shipping a responsive front end on top. Most of my work lives on GitHub, and several projects are deployed and live below.",
  // Shown as rows under the portrait. Add education here, e.g.
  // { label: "Education", value: "B.Sc. in CSE — Your University", meta: "2021 — 2025" },
  facts: [
    { label: "Role", value: "Full-Stack Developer", meta: "MERN" },
    { label: "Focus", value: "React front ends, Node / Express APIs", meta: "Web" },
  ],
};

export const experience = [
  {
    company: "Pathao",
    position: "Industrial Attachment",
    duration: "February 2026 — March 2026",
  },
  {
    company: "Cyenetic-Solution",
    position: "Backend Developer (Part-Time)",
    duration: "September 2026 — November 2026",
  },
];

export const projects = [
  {
    title: "Territory Runner",
    desc: "Territory-capture arcade game",
    github: "https://github.com/TahsanX/Territory-Runner",
    link: "https://territory-runner.tahsan.tech/",
    kind: "Live",
  },
  {
    title: "AeroShare",
    desc: "Peer-to-peer file sharing app",
    github: "https://github.com/TahsanX/AeroShare",
    link: "https://aeroshare.tahsan.tech/",
    kind: "Live",
  },
  {
    title: "ResearchPilot",
    desc: "Research workflow assistant",
    github: "https://github.com/TahsanX/ResearchPilot",
    link: "https://github.com/TahsanX/ResearchPilot",
    kind: "Source",
  },
  {
    title: "ScrollWise",
    desc: "Scroll-based browsing utility",
    github: "https://github.com/TahsanX/ScrollWise",
    link: "https://github.com/TahsanX/ScrollWise",
    kind: "Source",
  },
];

export const upcomingProjects = [
  {
    title: "NightOwl",
    github: "https://github.com/TahsanX/NightOwl",
    status: "Upcoming / In Development",
  },
  {
    title: "QLoRA Fine-tuning Using Distillation Approach",
    github: "https://github.com/TahsanX/Distilation-And-Finetuning",
    status: "Upcoming / In Development",
  },
];

// Accepted research papers — not yet published, so no external link is shown.
export const research = [
  {
    title:
      "Modality-Conditioned Ensembles and Zero-Shot Cross-Encoder Reranking for Relation Classification Between Astronomy-Paper Objects",
    venue: "Accepted — AACL-IJCNLP 2026",
    status: "To be published in ACL Anthology",
  },
  {
    title: "Uncertainty-Aware and Explainable Thyroid Nodule Segmentation with a Boundary-Field EfficientNet",
    venue: "Accepted — ICCIT 2026",
    status: "To be published in IEEE Xplore",
  },
];

export const currentResearch = "System One Model";

export const interestedDomains = ["Computer Vision", "Natural Language Processing (NLP)", "Robotics", "Autonomous Vehicles"];

export const skills = [
  { group: "Development & Frameworks", items: ["React", "Next.js", "Node.js", "Express.js", "FastAPI", "Prisma ORM"] },
  { group: "Programming & Communication", items: ["WebRTC", "WebSocket", "Git"] },
  { group: "AI, LLM & Agentic Systems", items: ["LangChain", "LangGraph", "MCP", "RAG", "LLM", "VLM"] },
  { group: "ML & Computer Vision", items: ["PyTorch", "TensorFlow", "OpenCV", "YOLO"] },
  { group: "Backend & Database", items: ["PostgreSQL", "SFU"] },
];

export const nav = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "research", label: "Research" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];
