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
    points: [
      "Contributed to a Fastify/TypeScript backend powering the company admin and frontend panels — 95 API endpoints across 15 modules.",
      "Worked with PostgreSQL, Drizzle ORM, Redis and Zod for API integration, data validation and module-level testing.",
    ],
  },
];

export const education = [
  {
    place: "Rajshahi University of Engineering & Technology",
    detail: "B.Sc. in Computer Science & Engineering",
    duration: "2023 — 2027 (Expected)",
  },
  { place: "Rajuk Uttara Model College", detail: "Higher Secondary", duration: "2019 — 2021" },
  { place: "Rajuk Uttara Model College", detail: "Secondary", duration: "2014 — 2019" },
];

export const achievements = [
  { title: "BUET CSE FEST 2024 Hackathon", detail: "Top 20 of 420 teams" },
  { title: "WASP 2026 Datathon", detail: "6th place" },
  { title: "BUP Hackathon 2026", detail: "Top 25 teams" },
  { title: "SUST Hackathon 2026", detail: "Top 50 teams" },
];

// `key` picks the preview image in Work.jsx. `fit: "contain"` is for phone
// screenshots, which would be cropped badly by the default cover.
export const projects = [
  {
    key: "territory-runner",
    title: "Territory Runner",
    desc: "A running app where closing a GPS loop claims the ground inside it, and running over someone else's territory takes the overlap. Stealing land is a geometry problem, so the database solves it instead of the server.",
    highlights: [
      "Capture and steal are one PostGIS transaction: ST_Difference against only the rows a GiST index proves actually intersect, locked with SELECT … FOR UPDATE.",
      "Survives every shape a loop can leave behind — a trimmed edge, a territory cut into a two-part MultiPolygon, or a hole punched clean through the middle.",
      "Noisy GPS is filtered before it can count: fixes worse than ±25 m, the first 3 of a run, moves under 5 m and jumps over 7 m/s are all dropped.",
      "Benchmarked at 200 territories over a 310 ms link — 1,800 GPS fixes batched into 90 queries (20× fewer round trips), ~50 ms server-side capture, viewport reads of 10 rows / 1.2 KB instead of the whole table.",
      "A check_area_integrity() invariant asserts every user's stored area equals the true sum of their polygons, re-run after each test scenario: zero drift.",
    ],
    tags: ["Node", "Express", "PostGIS", "Supabase", "Expo", "Leaflet"],
    github: "https://github.com/TahsanX/Territory-Runner",
    link: "https://territory-runner.tahsan.tech/",
    apk: "https://expo.dev/accounts/tahsan_x0/projects/territory-running-app/builds/c9e4b279-8788-4f22-8ab9-4021a91dfb0d",
    kind: "Live",
  },
  {
    key: "aeroshare",
    title: "AeroShare",
    desc: "Drop a file, get a short link, share it — no account, and links expire after 1 or 7 days. The point of the design is that the app server never touches the bytes.",
    highlights: [
      "The browser PUTs straight to storage with presigned URLs; anything over 5 MB is split into 8 MB parts, 3 uploading in parallel with backoff retries — roughly 1.5× faster on large files.",
      "Signed download URLs are cached in Redis, making repeat downloads ~3× faster; every Redis call fails open, so a cache outage costs speed rather than availability.",
      "Base62 8-character codes give 218 trillion links — under a 0.25% collision chance even with a million files live at once.",
      "Sliding-window rate limit of 10 requests per minute per IP, load-tested at 50 concurrent uploads with a 90% success rate.",
      "zod contracts are shared by client and server, so the upload rules are declared once and enforced on both sides.",
    ],
    tags: ["Next.js 16", "React 19", "TypeScript", "Supabase", "Upstash Redis"],
    github: "https://github.com/TahsanX/AeroShare",
    link: "https://aeroshare.tahsan.tech/",
    kind: "Live",
  },
  {
    key: "scrollwise",
    title: "ScrollWise",
    desc: "Counts the short-form videos you scroll past — Reels, Shorts, TikTok, Spotlight — and puts the number where you can't avoid it: floating over the feed, and on the home screen. The hard part is deciding what actually counts as one reel.",
    highlights: [
      "The first build counted raw scroll events and scored under 30% on a device: profile grids counted as reels, a bounce-back swipe recounted the same one, and a single swipe fired a burst of events.",
      "Rewritten so accessibility events only decide when to look, never what happened. Each settled probe identifies the feed by view id, then by pager geometry, then by a stacked like/comment/share column — a profile satisfies none, so it never counts.",
      "Every reel is reduced to a hash of its labels with digits and action words stripped, so a like count ticking 12.3K → 12.4K or a Like → Unlike tap is still the same reel; a 30-minute seen window kills rewatches and comment-sheet scrolling.",
      "Kotlin owns detection and Room storage and never crosses the RN bridge — onAccessibilityEvent fires while a thumb is moving, and the service runs with the app closed and no JS context alive.",
      "Captions are hashed before they are stored and the APK ships without Android's INTERNET permission, so there is structurally no path off the device. Bangla vowel signs are handled explicitly rather than shredding captions.",
    ],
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
    desc: "A hiring platform where companies build timed MCQ, written and coding assessments from a problem bank, pay to publish, then invite and grade candidates. Most of the work is making a timed, paid, three-role workflow safe under concurrency.",
    highlights: [
      "Starting an attempt locks the invitation with SELECT … FOR UPDATE, and a partial unique index permits exactly one IN_PROGRESS attempt per candidate — a double-clicked Start cannot open two.",
      "Deadlines live server-side; an expired attempt is auto-graded lazily on access with a 5 s grace, and guarded updateMany calls make submit, expire and payment settlement idempotent.",
      "Publishing is settled by Stripe's signed webhook rather than the browser redirect, through one guarded DRAFT → PENDING_PAYMENT → PUBLISHED → CLOSED transition that writes its audit row in the same transaction as the change.",
      "Joi validation on every body, query and param, hashed invitation tokens, seeded question shuffling that never ships the answers, and a CSV formula-injection guard on report export.",
      "Redis caches reports, dashboards and problem lists with prefix invalidation behind sliding-window rate limits — and fails open, so Redis going down never takes the exam with it.",
    ],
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
    desc: "A research assistant that runs on a schedule instead of a prompt: it proposes five topics each night over Telegram and, once you pick one, delivers a critical review of the matching arXiv papers by email the next morning.",
    highlights: [
      "Three Make.com scenarios split the work — 9 PM topic discovery, a Telegram bot that validates the reply, and 9 AM retrieval and analysis.",
      "Human-in-the-loop by design: Gemini proposes, you choose. The bot accepts a number embedded in a sentence but rejects replies that are ambiguous or name two topics at once.",
      "A selection closes once recorded, so later messages cannot overwrite it; the next scheduled batch is what opens the next choice.",
      "The review prompt is pointed at methodology verification, genuine drawbacks and research openings — not summary — and the result is stored as structured Supabase records alongside the emailed report.",
    ],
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
