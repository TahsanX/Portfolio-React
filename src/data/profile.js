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

// `key` picks the preview image in Work.jsx. `fit: "contain"` is for phone
// screenshots, which would be cropped badly by the default cover.
export const projects = [
  {
    key: "territory-runner",
    title: "Territory Runner",
    desc: "A running app where closing a GPS loop captures the ground inside it. Run over someone else's territory and the overlap becomes yours — the geometry difference is resolved atomically in PostGIS.",
    stat: "20× fewer DB round trips · ~50 ms territory capture",
    tags: ["Node", "Express", "PostGIS", "Supabase", "Expo", "Leaflet"],
    github: "https://github.com/TahsanX/Territory-Runner",
    link: "https://territory-runner.tahsan.tech/",
    apk: "https://expo.dev/accounts/tahsan_x0/projects/territory-running-app/builds/c9e4b279-8788-4f22-8ab9-4021a91dfb0d",
    kind: "Live",
  },
  {
    key: "aeroshare",
    title: "AeroShare",
    desc: "Simple file sharing with short links — drop a file, get a link, share it. No account needed. The browser uploads straight to storage with presigned URLs, and links expire after 1 or 7 days.",
    stat: "Base62 short links · multipart upload above 5 MB",
    tags: ["Next.js 16", "React 19", "TypeScript", "Supabase", "Upstash Redis"],
    github: "https://github.com/TahsanX/AeroShare",
    link: "https://aeroshare.tahsan.tech/",
    kind: "Live",
  },
  {
    key: "scrollwise",
    title: "ScrollWise",
    desc: "Counts the short-form videos you scroll past — Reels, Shorts, TikTok, Spotlight — and puts the number where you can't avoid it: floating over the feed, and on your home screen. Everything stays on the device.",
    stat: "Ships without Android's INTERNET permission",
    tags: ["Kotlin", "Android", "Expo Module", "Room", "TypeScript"],
    github: "https://github.com/TahsanX/ScrollWise",
    apk: "https://expo.dev/artifacts/eas/zuKCUPPoRj3k4Bo9KWP_2oqPcDtG2xF2bNz39mG96lg.apk",
    kind: "Android",
    fit: "contain",
    wide: true,
  },
  {
    key: "codeassess",
    title: "CodeAssess",
    desc: "A developer assessment platform. Companies build timed MCQ, written and coding tests from a problem bank, pay with Stripe to publish, then invite and grade candidates — who sit a server-timed exam that saves answers as they type.",
    stat: "Three roles · Stripe-verified publishing · server-side deadlines",
    tags: ["Next.js 16", "React 19", "Express", "Prisma", "PostgreSQL", "Stripe", "Clerk"],
    link: "https://codeassess.tahsan.tech/",
    repos: [
      { label: "Frontend code", href: "https://github.com/TahsanX/Assignment7" },
      { label: "Backend code", href: "https://github.com/TahsanX/Assignment6" },
    ],
    kind: "Live",
  },
  {
    key: "researchpilot",
    title: "ResearchPilot",
    desc: "An AI research workflow that suggests five topics daily over Telegram, then pulls matching arXiv papers for the one you pick, runs a critical review through Gemini, emails the report and stores it in Supabase.",
    stat: "Two scheduled scenarios · 9 PM discovery, 9 AM analysis",
    tags: ["Make.com", "Gemini", "Supabase", "Telegram", "arXiv", "Gmail"],
    github: "https://github.com/TahsanX/ResearchPilot",
    scenario: "https://eu1.make.com/public/shared-scenario/HnN4tlmWq4o/research-pilot-front",
    kind: "Automation",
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

// A paper gets a `url` once it is actually published; until then only the
// acceptance and the venue are shown.
export const research = [
  {
    title:
      "Modality-Conditioned Ensembles and Zero-Shot Cross-Encoder Reranking for Relation Classification Between Astronomy-Paper Objects",
    venue: "Published — WASP @ AACL-IJCNLP 2026",
    status: "ACL Anthology · pages 112–121",
    url: "https://aclanthology.org/2026.wasp-1.13/",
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
