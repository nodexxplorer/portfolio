/**
 * All site copy lives here. Edit this file to change text, add projects,
 * or fill in case-study details. Nothing else needs to change.
 */

export const site = {
  name: "NodeXplorer",
  handle: "nodexxplorer",
  person: "Fortune Divinewill",
  email: "royaldivinewill24@gmail.com",
  github: "https://github.com/nodexxplorer",
  githubLabel: "github.com/nodexxplorer",
  location: "Uyo, Akwa Ibom, Nigeria",
  shortLocation: "Uyo, Nigeria",
  url: "https://nodexxplorer.vercel.app",
} as const;

export type Category = "Platform" | "Client" | "Research";

export type Project = {
  slug: string;
  name: string;
  /** Small label shown on the right of the work rows */
  label: string;
  category: Category;
  /** Short line used on cards and rows */
  summary: string;
  tags: string[];
  /** Key facts shown under the case-study title. Add Role, Year, Stack here. */
  details: { label: string; value: string }[];
  /** Case-study sections. Sections without a body are hidden. */
  overview: string;
  challenge?: string;
  approach?: string;
  outcome?: string;
  /** Files in /public, e.g. "/projects/aces-zone/hero.jpg". Empty = placeholder. */
  hero?: string;
  screenshots?: string[];
  /** Optional links */
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "aces-zone",
    name: "ACES Zone",
    label: "PLATFORM",
    category: "Platform",
    summary: "Academic management platform built for the final-year project.",
    tags: ["Platform", "Final-year"],
    details: [
      { label: "Type", value: "Final-year project" },
      { label: "Frontend", value: "React 19, TypeScript, offline-first PWA" },
      { label: "Backend", value: "Go, Gin" },
      { label: "Data", value: "PostgreSQL 16, Redis, Cloudflare R2" },
    ],
    overview:
      "A full-stack academic management platform, built as my final-year project at the University of Uyo.",
    approach:
      "The frontend is a React 19 and TypeScript app that works offline as a PWA. It talks to a Go API built on Gin, backed by PostgreSQL 16 for data, Redis for caching and Cloudflare R2 for file storage. Access is controlled with JWT-based role permissions across eight user roles, and fees can be paid through Nigerian gateways: OPay and Paystack.",
  },
  {
    slug: "clipx",
    name: "ClipX",
    label: "STREAMING",
    category: "Platform",
    summary: "Movie and series streaming platform.",
    tags: ["Streaming"],
    details: [{ label: "Type", value: "Streaming platform" }],
    overview: "A streaming platform for movies and series.",
  },
  {
    slug: "ebereoma-technologies",
    name: "EbereOma Technologies",
    label: "CLIENT",
    category: "Client",
    summary: "Full-stack company website for a client, built on Next.js and Supabase.",
    tags: ["Client", "Next.js", "Supabase"],
    details: [
      { label: "Type", value: "Client project" },
      { label: "Stack", value: "Next.js, Supabase" },
    ],
    overview:
      "A full-stack company website built for EbereOma Technologies on Next.js and Supabase.",
    approach:
      "The site uses a red, black and white design system with a dark and light mode. It includes a shop page where customers can enquire over WhatsApp, and an admin upload flow so the client can manage products themselves.",
  },
  {
    slug: "flare-monitoring",
    name: "Flare Monitoring",
    label: "RESEARCH",
    category: "Research",
    summary: "Open-data gas flare detection pipeline for the Niger Delta.",
    tags: ["Research", "Niger Delta"],
    details: [
      { label: "Type", value: "Journal paper" },
      { label: "Data", value: "VIIRS Nightfire" },
    ],
    overview:
      "An open-data pipeline for detecting and monitoring gas flares in the Niger Delta, written up as a six-page journal paper.",
    approach:
      "The pipeline ingests VIIRS Nightfire data and exposes it through an API and a dashboard. It is designed scale-first: the paper's main contribution is how the pipeline scales, rather than the detection method itself.",
  },
  {
    slug: "attendance-system",
    name: "Attendance System",
    label: "GO",
    category: "Platform",
    summary:
      "Class attendance verified with phone biometrics: Face ID, fingerprint or passcode.",
    tags: ["Go", "Biometrics"],
    details: [
      { label: "Backend", value: "Go" },
      { label: "Clients", value: "React web, React Native mobile" },
      { label: "Scope", value: "One department" },
    ],
    overview:
      "An attendance system for a single department that authenticates students through their phone: Face ID, fingerprint, or the device passcode, whichever the phone has.",
    approach:
      "A Go backend serves a React web app and a React Native mobile app. Lecturers can also use an external fingerprint scanner as a check-in terminal, alongside students checking in from their own phones.",
  },
];

export const filters: ("All" | Category)[] = ["All", "Platform", "Client", "Research"];

export const marquee = "FULLSTACK ✦ ML RESEARCH ✦ QUANTUM ✦ AGENCY ✦ NEXT.JS ✦ GO ✦ ";

export const stack = ["Next.js", "React", "TypeScript", "Go", "PostgreSQL", "Supabase", "Python", "Solidity"];

export const accordion = [
  { title: "Web and fullstack development", body: "Production websites and platforms, from database to interface." },
  { title: "ML research", body: "Applied research, including a journal paper on gas flare monitoring." },
  { title: "Agency and client work", body: "Projects delivered end to end through NodeXplorer." },
  { title: "Quantum computing", body: "Four IBM Quantum certifications." },
];

export const services = [
  { n: "01", title: "Web and fullstack development", body: "Production websites and platforms, from database to interface.", tags: ["Next.js", "React", "TypeScript", "Go"] },
  { n: "02", title: "ML research", body: "Applied research and data pipelines, including published work on gas flare monitoring.", tags: ["Python", "Research"] },
  { n: "03", title: "Agency and client work", body: "Projects delivered end to end through NodeXplorer.", tags: ["Websites", "Platforms"] },
  { n: "04", title: "Quantum computing", body: "Quantum work backed by four IBM Quantum certifications.", tags: ["IBM Quantum"] },
];

export const process = [
  { n: "01", title: "Discover", body: "We agree on the problem, the users and the scope." },
  { n: "02", title: "Design", body: "Layouts and flows you can react to before anything is built." },
  { n: "03", title: "Build", body: "Fullstack implementation with regular check-ins." },
  { n: "04", title: "Ship", body: "Launch, handover and support." },
];

export const facts = [
  { label: "BASED IN", value: "Uyo, Nigeria" },
  { label: "DEGREE", value: "B.Eng Computer Engineering" },
  { label: "LANGUAGES", value: "English, Ibibio, Igbo, Spanish" },
  { label: "CERTIFIED", value: "IBM Quantum ×4" },
];

export const timeline = [
  { when: "2020 – 2026", title: "B.Eng Computer Engineering, University of Uyo", body: "Computing systems, embedded systems, software development, algorithms and system architecture." },
  { when: "Founder", title: "NodeXplorer", body: "Web development and digital agency, delivering client builds end to end." },
  { when: "2025", title: "freeCodeCamp", body: "Responsive Web Design, JavaScript Algorithms and Data Structures, Front End Libraries." },
  { when: "2025", title: "Mita School tech talent training", body: "Frontend development, product design and teamwork, with hackathons and code reviews." },
  { when: "Now", title: "Gas flare monitoring research", body: "Journal paper on an open-data gas flare detection pipeline for the Niger Delta." },
];

/** Lines typed out in the hero terminal. `prompt` lines start with "$". */
export const terminal = [
  { prompt: true, text: "~/nodexxplorer/whoami" },
  { prompt: false, text: "fortune-divinewill" },
  { prompt: true, text: "cat role.txt" },
  { prompt: false, text: "fullstack dev · ML researcher · founder" },
  { prompt: true, text: "ls certs/" },
  { prompt: false, text: "ibm-quantum ×4" },
];
