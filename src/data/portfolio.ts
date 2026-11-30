/**
 * All site content lives here. Sourced from the redesign file and the
 * previous portfolio (yaredgari-portfolio.vercel.app) + résumé.
 *
 * Placeholders are marked `TODO(Yared)`. Empty strings are hidden on the
 * live site (see `isFilled` in src/lib/content.ts), so it is safe to leave
 * a field blank until you have a real, verified value for it.
 */

export const profile = {
  name: "Yared Gari",
  // TODO(Yared): if you set up an email on your own domain, replace this (it is used everywhere on the site).
  email: "yaredbacha@gmail.com",
  phone: "206-641-0154",
  location: "Seattle, WA",
  resume: "/ResumeYared.pdf",
  mapUrl: "https://www.google.com/maps/place/Seattle,+WA",
};

// TODO(Yared): decide whether to keep Instagram and Facebook. If they are personal
// accounts, delete those two lines and keep GitHub, LinkedIn and X.
export const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/yared-gari-472620111/" },
  { label: "GitHub", href: "https://github.com/YaredBachaGari" },
  { label: "Twitter", href: "https://twitter.com/BachaYared" },
  { label: "Instagram", href: "https://www.instagram.com/yaredgari/" },
  { label: "Facebook", href: "https://www.facebook.com/100002521598014/" },
] as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/#small-business", label: "Small business" },
  { href: "/projects", label: "Projects" },
  { href: "/certificates", label: "Certificates" },
  { href: "/contact", label: "Contact" },
] as const;

/*
 * Headline metrics. The number is `value`; `suffix`/`accent` are appended.
 * Six products = the six AI projects listed below (Permit-Ready AI,
 * RealtorFarm, Digital Defense, PermitFlow AI, Baruu, YACC).
 */
export const stats = [
  { value: 20, suffix: "%", accent: "+", label: "user-acquisition lift from A/B tests I ran at McKinsey & Company" },
  { value: 6, suffix: "", accent: "", label: "AI products & automation pipelines built as lead engineer" },
  { value: 15, suffix: "+ yrs", accent: "", label: "across civil engineering, research & software", highlight: true },
  { value: 7, suffix: " yrs", accent: "", label: "teaching university engineering courses" },
] as const;

export const ticker = [
  "AI agents",
  "LLM pipelines",
  "Next.js",
  "TypeScript",
  "n8n",
  "Rules engines",
  "React",
  "Node.js",
  "Hydraulics",
  "PostgreSQL",
  "Docker",
  "Automation",
];

/**
 * "Who it helps → Problem → Result" lines shown above the tags on every AI
 * project card. A line that is empty (or still says TODO) is hidden.
 */
export type Outcome = { helps: string; problem?: string; result?: string };

const outcomes = {
  permitReady: {
    helps: "Real estate agents & investors",
    problem: "Checking whether a lot can legally hold an ADU meant hours in zoning code.",
    result: "", // TODO(Yared): add a measured result, e.g. "X hours → Y minutes per check".
  },
  realtorFarm: {
    helps: "Agents looking for distressed-property leads",
    problem: "Manual record searching across three cities.",
    result: "", // TODO(Yared): add a measured result, e.g. records verified per day / hours saved.
  },
  digitalDefense: {
    helps: "Everyday viewers and small businesses targeted by scams",
    problem: "Scam education is slow and expensive to produce.",
    result: "", // TODO(Yared): add a measured result, e.g. videos published, views, production time per video.
  },
  permitFlow: {
    helps: "Construction contractors",
    problem: "Missed stormwater inspections and corrective actions.",
    result: "", // TODO(Yared): add a measured result.
  },
  baruu: {
    helps: "Afaan Oromoo and Amharic speakers learning English",
    problem: "Few learning tools in their language.",
    result: "", // TODO(Yared): add a measured result.
  },
  yacc: {
    helps: "Builders who run multi-agent teams",
  },
} satisfies Record<string, Outcome>;

export const featured = {
  name: "YACC — Agentic Command Center",
  tags: ["Featured", "Open source", "Multi-agent"],
  desc: "A settings-driven multi-agent workspace that becomes a dev team, R&D lab or content studio depending on how you set it up. A human CEO directs a lead agent that plans, hires temporary agents, reviews and reports — all inside a live 2D office where every agent has a desk.",
  bullets: [
    "Lead-agent orchestration & review",
    "Org, roles & models saved to YAML",
    "Subscription or API auth per model",
    "Claude, OpenAI, Gemini, Perplexity, DeepSeek",
  ],
  href: "https://github.com/YaredBachaGari/YACC",
  outcome: outcomes.yacc as Outcome,
};

/*
 * Home-page AI cards, in display order. The featured YACC block is shown
 * after these. When the first small-business case study exists, it goes
 * first (see src/data/smallBusiness.ts).
 */
export const aiProjects: {
  kind: string;
  role: string;
  name: string;
  desc: string;
  tags: string[];
  outcome: Outcome;
}[] = [
  {
    kind: "PropTech · AI",
    role: "Lead engineer & product owner",
    name: "Permit-Ready AI",
    desc: "ADU feasibility for real estate agents and investors. A per-jurisdiction rules engine turns zoning code into instant, explainable go / no-go answers.",
    tags: ["Rules engine", "YAML schema", "CI checks", "HB 1110 · 1337"],
    outcome: outcomes.permitReady,
  },
  {
    kind: "Data pipeline",
    role: "Engineer",
    name: "RealtorFarm",
    desc: "A daily scheduled run that collects, verifies and scores property records across three King County cities — strict validation, zero fabricated data.",
    tags: ["Scheduled agents", "GIS checks", "Python"],
    outcome: outcomes.realtorFarm,
  },
  {
    kind: "Media automation",
    role: "Creator & builder",
    name: "Digital Defense",
    desc: "A scam-prevention YouTube channel run on an automated pipeline: topic scoring, local-LLM scriptwriting and AI video production.",
    tags: ["n8n", "Ollama", "Kling"],
    outcome: outcomes.digitalDefense,
  },
  {
    kind: "Construction SaaS",
    role: "Founder & engineer",
    name: "PermitFlow AI",
    desc: "Stormwater compliance for contractors: predictive BMP alerts, a multi-site GC portal and a corrective-action tracker.",
    tags: ["Predictive alerts", "Offline-first", "React Native"],
    outcome: outcomes.permitFlow,
  },
  {
    kind: "EdTech · 3D",
    role: "MVP builder",
    name: "Baruu",
    desc: "A browser-based 3D language-learning world for Afaan Oromoo and Amharic speakers learning English, with an AI instructor giving live feedback.",
    tags: ["Three.js", "AI feedback", "TPR"],
    outcome: outcomes.baruu,
  },
];

export type SkillLayer = { id: string; label: string; blurb: string; items: string[] };

export const skillLayers: SkillLayer[] = [
  {
    id: "ai",
    label: "AI & Agents",
    blurb: "Multi-agent orchestration, LLM pipelines and automation that run end to end — planning, tool use, review and human approval.",
    // TODO(Yared): if you have used Codex, Custom GPTs or ChatGPT Business/Team, add only the confirmed ones after "OpenAI / ChatGPT".
    items: ["OpenAI / ChatGPT", "Multi-agent orchestration", "Claude", "Gemini", "Perplexity", "DeepSeek", "Ollama · local LLMs", "n8n automation", "Browser automation", "Prompt & workflow design", "YAML rules engines", "Human-in-the-loop", "AI video (Kling)"],
  },
  {
    id: "code",
    label: "Full-stack",
    blurb: "Production web engineering — typed, tested and shipped, from McKinsey to my own products.",
    items: ["Next.js", "React", "React Native", "TypeScript", "Node.js", "Python", "Java", "PostgreSQL", "Docker", "Three.js", "JavaScript", "Redux", "Express.js", "GraphQL", "REST APIs", "MySQL", "MongoDB", "SQLite3", "Sequelize", "Prisma", "Jest", "AWS", "Azure", "Tailwind", "Figma", "Git · GitHub"],
  },
  {
    id: "domain",
    label: "Domain",
    blurb: "The context that makes AI output trustworthy: I’ve designed water systems, taught engineers and read the regulations line by line.",
    items: ["Hydraulic & water resources engineering", "Stormwater compliance", "Permitting & zoning (WA HB 1110 / HB 1337)", "GIS data checks", "Real estate data pipelines", "Setback & permit logic", "Cost estimating", "Data analytics", "Published research", "Product ownership · PRDs"],
  },
  {
    id: "soft",
    label: "Soft skills",
    blurb: "Seven years in a classroom taught me to explain complex systems simply — to students, stakeholders and now to agents.",
    // TODO(Yared): confirm the languages you speak (e.g. Amharic, Afaan Oromoo, English) and add them here if true.
    items: ["University teaching (7 yrs)", "Workshop & curriculum design", "Supervising undergraduate research (5 cohorts)", "Explaining technical ideas to non-technical audiences", "Cross-cultural communication", "Teamwork", "Problem solving", "Growth mindset", "Research"],
  },
];

/*
 * NOTE: the redesign left the founder start year open ("[YEAR] — Now").
 * The value below is a best guess — confirm and edit it here.
 */
export const jobs: {
  when: string;
  title: string;
  org: string;
  desc: string;
  highlight?: { text: string; confirmed: boolean };
}[] = [
  {
    when: "2024 — Now",
    title: "Founder & AI Engineer",
    org: "Independent — YACC, Permit-Ready AI, PermitFlow AI",
    desc: "Designing and shipping agentic platforms and vertical AI products end to end: PRDs, rules schemas, orchestration, UI and operations.",
  },
  {
    when: "2022 — 2025",
    title: "Software Engineer",
    org: "McKinsey & Company · Atlanta",
    desc: "Built the McKinsey Quarterly digital edition and Insight store (5k+ new users in the first month), ran Adobe Analytics A/B tests that lifted user acquisition by 20%+, and wrote unit & integration suites that sharply cut production issues.",
  },
  {
    when: "2021 — 2022",
    title: "Software Engineer",
    org: "Axious Solution · Washington, DC",
    desc: "Documented new features (20% faster onboarding), helped resolve production issues (25% fewer critical incidents) and fixed performance bottlenecks for a 15% speed gain.",
  },
  {
    when: "2019 — 2020",
    title: "Visiting Researcher",
    org: "UW–Madison & University of Calgary",
    desc: "Researched equitable water management in the Nile basin and published the findings in an international journal.",
  },
  {
    when: "2013 — 2020",
    title: "Instructor",
    org: "Bahir Dar Institute of Technology",
    desc: "Taught open-channel hydraulics, Hydraulics I & II and hydraulic structures, published two journal articles and supervised five cohorts of undergraduate research projects.",
    // TODO(Yared): confirm this wording is accurate, then set `confirmed: true` to show it on the site.
    highlight: {
      text: "Designed and taught hands-on courses; translated complex engineering concepts for first-year students.",
      confirmed: false,
    },
  },
  {
    when: "2009 — 2012",
    title: "Office Engineer",
    org: "Amhara Water Works Construction Enterprise",
    desc: "Prepared construction action plans for 20+ projects, bills of quantity and payment certificates, plus weekly progress and cost-benefit evaluations.",
  },
];

export const education = [
  { when: "2023", name: "React Nanodegree", org: "Udacity", tone: "white" },
  { when: "2022", name: "Certified Full-Stack Developer", org: "Multiverse Bootcamp", tone: "white" },
  { when: "2021", name: "Java Full-Stack Developer", org: "Atlanta Technical College · Generation USA", tone: "white" },
  { when: "2011 — 2012", name: "M.Sc. Hydraulic Engineering", org: "Bahir Dar Institute of Technology", tone: "ink" },
  { when: "2005 — 2009", name: "B.Sc. Water Resource Engineering", org: "Bahir Dar University", tone: "blush" },
] as const;

export type Project = {
  type: "ai" | "web";
  cat: string;
  mono: string;
  name: string;
  desc: string;
  tags: string[];
  link?: string;
  image?: string;
  outcome?: Outcome;
};

export const projects: Project[] = [
  // AI work, in display order (the small-business case study goes first once it exists).
  { type: "ai", cat: "PropTech", mono: "PR", name: "Permit-Ready AI", desc: "ADU feasibility for agents and investors, powered by a per-jurisdiction rules engine that turns zoning code into explainable answers.", tags: ["Rules engine", "YAML schema", "CI checks"], outcome: outcomes.permitReady },
  { type: "ai", cat: "Data", mono: "RF", name: "RealtorFarm", desc: "Daily scheduled collection, verification and scoring of property records across three King County cities.", tags: ["Scheduled agents", "GIS checks", "Python"], outcome: outcomes.realtorFarm },
  { type: "ai", cat: "Automation", mono: "DD", name: "Digital Defense", desc: "Scam-prevention YouTube channel on an automated pipeline: topic scoring, local-LLM scripts and AI video production.", tags: ["n8n", "Ollama", "Kling"], outcome: outcomes.digitalDefense },
  { type: "ai", cat: "SaaS", mono: "PF", name: "PermitFlow AI", desc: "Stormwater compliance for contractors: predictive BMP alerts, a multi-site GC portal and a corrective-action tracker.", tags: ["Predictive alerts", "Offline-first", "React Native"], outcome: outcomes.permitFlow },
  { type: "ai", cat: "EdTech", mono: "BA", name: "Baruu", desc: "3D browser world for Afaan Oromoo and Amharic speakers learning English, with an AI instructor giving live feedback.", tags: ["Three.js", "AI feedback"], outcome: outcomes.baruu },
  { type: "ai", cat: "Agents", mono: "YACC", name: "YACC — Agentic Command Center", desc: "Settings-driven multi-agent workspace: a human CEO, a lead agent and per-project teams working in a live 2D office. Org, roles and models live in YAML.", tags: ["Multi-agent", "Claude · GPT · Gemini", "YAML"], link: "https://github.com/YaredBachaGari/YACC", outcome: outcomes.yacc },
  { type: "web", cat: "Web", mono: "YG", name: "Personal Portfolio", desc: "My original personal site showcasing my skills and who I am as a developer.", tags: ["Next.js", "TypeScript", "Tailwind", "Figma"], link: "https://github.com/YaredBachaGari/YGPortfolio", image: "/projects/personalPortfolio.png" },
  { type: "web", cat: "Web", mono: "NF", name: "Netflix Clone", desc: "A hobby movie site built to reinforce the new features of Next.js 13, Prisma and Tailwind CSS.", tags: ["Next.js", "Prisma", "MongoDB", "Tailwind"], link: "https://github.com/YaredBachaGari/YGnetflixclone2023", image: "/projects/NetflixClone.png" },
  { type: "web", cat: "Social", mono: "IF", name: "InstaFraud", desc: "A simplified social network with Instagram- and Twitter-like features, built during the Multiverse apprenticeship.", tags: ["React", "Express", "MySQL", "Docker"], link: "https://github.com/InstaFraud/InstaFraud", image: "/projects/Instafraud2.png" },
  { type: "web", cat: "App", mono: "EP", name: "Employees Poll App", desc: "An employee polling app built for Udacity’s React Nanodegree.", tags: ["React", "Redux", "Jest", "TypeScript"], link: "https://github.com/YaredBachaGari/employee-poll", image: "/projects/pollappcropped.png" },
  { type: "web", cat: "Web", mono: "AB", name: "Airbnb Clone", desc: "A rental booking app with most of Airbnb’s core features, built while learning Prisma and MongoDB.", tags: ["Next.js", "TypeScript", "Prisma", "MongoDB"], link: "https://github.com/YaredBachaGari/airbnb-clone-yg", image: "/projects/airbnbclone.png" },
  { type: "web", cat: "EdTech", mono: "ML", name: "Multiverse E-learning", desc: "An online learning app inspired by YouTube and Multiverse’s coding room.", tags: ["React", "Node.js", "SQLite", "Docker"], link: "https://github.com/multiverse-elearning-project/multiverse-elearning-project", image: "/projects/multiverseElearning.png" },
  { type: "web", cat: "App", mono: "IM", name: "Inventory Management", desc: "An inventory app built with fellow learners in the Multiverse apprenticeship.", tags: ["React", "Express", "SQLite"], link: "https://github.com/inventoryProject0/inventory-app", image: "/projects/inventoryapp.png" },
  { type: "web", cat: "Hackathon", mono: "DS", name: "Developers Stat", desc: "Gives recruiters insight into developers from their GitHub, LinkedIn and Twitter data. Built at a Multiverse hackathon.", tags: ["React", "Chart.js", "Sequelize"], link: "https://github.com/YaredBachaGari/Developer-stat-app", image: "/projects/devstat.png" },
  { type: "web", cat: "Backend", mono: "LN", name: "Lights NoteBook", desc: "A CRUD backend for managing incident records, built during the Multiverse apprenticeship.", tags: ["Node.js", "Express", "MySQL", "Sequelize"], link: "https://github.com/death-notebook/lights-notebook", image: "/projects/DeathNoteBook.jpeg" },
];

export const research = [
  {
    title: "Quantifying the United Nations’ Watercourse Convention Indicators to Inform Equitable Transboundary River Sharing: Application to the Nile River Basin",
    authors: "Yared Gari, Paul Block, Getachew Assefa, Muluneh Mekonnen, Seifu A. Tilahun",
    venue: "Water (MDPI)",
    date: "8 September 2020",
    status: "Published",
    link: "https://www.mdpi.com/2073-4441/12/9/2499",
    image: "/research/paper1.jpeg",
  },
  {
    title: "Developing an Approach for Equitable and Reasonable Utilization of International Rivers: The Nile River",
    authors: "Yared Gari, Paul Block, Tammo S. Steenhuis, Muluneh Mekonnen, Getachew Assefa, Abebe Kidus Ephrem, Yared Bayissa, Seifu A. Tilahun",
    venue: "Water (MDPI)",
    date: "18 December 2023",
    status: "Published",
    link: "https://www.mdpi.com/2073-4441/15/24/4312",
    image: "/research/paper2.jpeg",
  },
];

export type Certificate = {
  type: "web" | "cloud" | "data" | "process";
  cat: string;
  name: string;
  issuer: string;
  date: string;
  image: string;
};

export const certificates: Certificate[] = [
  { type: "web", cat: "Full-stack", name: "Java Full-Stack Developer", issuer: "Generation USA · Atlanta Technical College", date: "2021", image: "/certificates/generationfullstack.jpg" },
  { type: "web", cat: "Full-stack", name: "React Nanodegree", issuer: "Udacity", date: "2023", image: "/certificates/reactNanodegree.png" },
  { type: "web", cat: "Frontend", name: "Next.js & React — The Complete Guide", issuer: "Udemy · Maximilian Schwarzmüller", date: "Apr 2023", image: "/certificates/nextjs.jpeg" },
  { type: "web", cat: "Frontend", name: "React Tutorial and Projects Course", issuer: "Udemy · John Smilga", date: "Dec 2022", image: "/certificates/ReactSmilga.jpeg" },
  { type: "web", cat: "Frontend", name: "JavaScript Developer", issuer: "W3Schools", date: "Certified", image: "/certificates/w3Javascript.png" },
  { type: "cloud", cat: "Cloud", name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", date: "Aug 2022", image: "/certificates/awscertification.png" },
  { type: "cloud", cat: "Cloud", name: "Ultimate AWS Certified Cloud Practitioner", issuer: "Udemy · Stephane Maarek", date: "Jul 2022", image: "/certificates/AwscloudPractitioner.jpeg" },
  { type: "data", cat: "Data", name: "Google Data Analytics Certificate", issuer: "Google · Coursera", date: "Jul 2021", image: "/certificates/googledataanalytics.png" },
  { type: "process", cat: "Process", name: "Agile Scrum Mastery: Full Project Simulation", issuer: "Udemy · Raj Elakkara", date: "Jul 2022", image: "/certificates/Agilescrum.jpeg" },
];
