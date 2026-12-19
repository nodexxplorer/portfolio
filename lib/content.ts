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
    slug: "savaye",
    name: "Savaye",
    label: "PLATFORM",
    category: "Platform",
    summary: "Software project hosted on GitHub.",
    tags: ["GitHub"],
    details: [
      { label: "Repository", value: "github.com/nodexxplorer/Savaye" },
    ],
    overview: "Project repository at github.com/nodexxplorer/Savaye.",
    links: [{ label: "GitHub", href: "https://github.com/nodexxplorer/Savaye" }],
  },
  {
    slug: "oldwyn",
    name: "Oldwyn",
    label: "E-COMMERCE",
    category: "Platform",
    summary: "Multi-page e-commerce storefront with shop, product, cart, checkout and account flows.",
    tags: ["E-commerce", "HTML", "CSS"],
    details: [
      { label: "Type", value: "E-commerce storefront" },
      { label: "Pages", value: "Shop, Product, Cart, Checkout, Profile" },
    ],
    overview:
      "A multi-page e-commerce web storefront covering product browsing, cart management, checkout, user login and profile pages.",
    links: [{ label: "GitHub", href: "https://github.com/nodexxplorer/oldwyn" }],
  },
  {
    slug: "stock-management-system",
    name: "Stock Management System",
    label: "GO",
    category: "Platform",
    summary: "Go and PostgreSQL backend service for tracking inventory, products, warehouses and orders.",
    tags: ["Go", "PostgreSQL", "API"],
    details: [
      { label: "Backend", value: "Go" },
      { label: "Database", value: "PostgreSQL" },
      { label: "Scope", value: "Inventory & warehouse API" },
    ],
    overview:
      "A stock management system for tracking products, inventory levels, warehouses and transactions, built collaboratively with a dedicated Go and PostgreSQL backend service.",
    approach:
      "Exposes RESTful HTTP handlers for inventory quantity tracking, reservations and expiring stock, alongside product catalog management, purchase orders, stock movements, stocktakes and warehouse transfers.",
    links: [{ label: "GitHub", href: "https://github.com/nodexxplorer/stock-management-system" }],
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
