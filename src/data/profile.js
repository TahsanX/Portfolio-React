// Everything the site says about you lives here. Empty strings / empty arrays
// are skipped by the UI, so fill in only what you want shown.

export const profile = {
  first: "Tahsan",
  last: "Zahid",
  role: "Software Engineer",
  roles: ["Software Engineer", "AI Engineer", "Research Enthusiast"],
  intro:
    "I automate the boring parts, ship React Native + Kotlin apps people actually open twice, build with Next.js until it feels instant, and harness-engineer the pipeline so it doesn't break at 3 AM. \"Move fast — just build it so it doesn't page you later.\"",
  github: "https://github.com/TahsanX",
  leetcode: "https://leetcode.com/u/Shershaah/",
  kaggle: "https://www.kaggle.com/tahsanzahid",
  linkedin: "https://www.linkedin.com/in/tahsan-zahid/",
  email: "", // e.g. "you@example.com" — shown as a contact channel
  resume: "/resume_Tahsan_Zahid.pdf",
};

export const about = {
  lead: "",
  body: "I picked CSE because it's basically a license to break things on purpose and call it \"debugging.\" My code works 100% of the time, 60% of the time. Give me a free weekend and I'll either ship something nobody asked for, lose an argument about a football match I wasn't even watching live, or get body-blocked by a boss fight I swore I'd beat \"real quick.\" 10/10 lifestyle, 0/10 sleep schedule.",
  // Shown as rows under the portrait. Add education here, e.g.
  // { label: "Education", value: "B.Sc. in CSE — Your University", meta: "2021 — 2025" },
  facts: [{ label: "Role", value: "AI Engineer · SQA · Software Engineer", meta: "" }],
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
  {
    group: "Development & Frameworks",
    items: ["React", "React Native", "Next.js", "Node.js", "Express.js", "FastAPI", "Prisma ORM"],
  },
  { group: "Programming & Communication", items: ["WebRTC", "WebSocket", "Git"] },
  { group: "AI, LLM & Agentic Systems", items: ["LangChain", "LangGraph", "MCP", "RAG", "LLM", "VLM"] },
  { group: "ML & Computer Vision", items: ["PyTorch", "TensorFlow", "OpenCV", "YOLO"] },
  { group: "Backend & Database", items: ["PostgreSQL", "SFU", "Payment Gateway"] },
  { group: "DevOps & Infrastructure", items: ["Docker", "Kubernetes"] },
];

export const nav = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "research", label: "Research" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];
