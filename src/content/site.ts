/**
 * Everything personal on the site lives in this file.
 */

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  name: string;
  tagline: string;
  color: string;
  year?: string;
  role?: string;
  builtWith?: string[];
  description?: string;
  primaryLink: ProjectLink;
  secondaryLink?: ProjectLink;
  /**
   * Pictures and videos, as paths under /public, for example "/work/one-1.jpg" or "/work/one-demo.mp4".
   * Shown as a row you scroll sideways. Videos (mp4, webm, mov) play silently while on screen.
   */
  images?: string[];
};

export type EarlierWork = {
  title: string;
  company: string;
  outcome: string;
  period: string;
};

export type CareerRole = {
  title: string;
  period: string;
  current?: boolean;
  headline: string;
  summary: string;
  highlights: string[];
  link?: ProjectLink;
};

export type CareerStop = {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  color: string;
  shade: string;
  current?: boolean;
  headline: string;
  summary: string;
  highlights: string[];
  link?: ProjectLink;
  roles?: CareerRole[];
};

export type Hat = {
  id: string;
  short: string;
  label: string;
  focusId: string;
  color: string;
  shade: string;
  tint: string;
  line: string;
  keywords: string[];
};

export const site = {
  name: "Naman",
  fullName: "Naman Sharma",
  title: "Naman Sharma — AI Product Engineer & 0→1 Builder",
  description:
    "AI product engineer building AI-native software from 0→1. Leading product and engineering for Tandem at Joveo across AI systems, product, full-stack infra, and interface craft.",
  url: "https://pekkaportfolio.vercel.app",

  headline: "I'm Naman. I build AI-native software from 0 to 1.",
  /** The second line is built from the three skills below: "My work sits between Product, Engineering and Design." */
  sublineStart: "My work sits between",
  about: [
    "Right now, I lead product and engineering for Tandem at Joveo, turning hiring from passive dashboards into a prompt-to-hire agent with strict human-in-the-loop guardrails. Outside of work, I build agent harnesses, evals, and full-stack AI tools—sweating the interface craft and small details so software feels obvious to trust. I also love editing videos and tinkering with everything AI.",
  ],
  /** Each skill gets its own sign on the pole. Keep the three keys and short labels for the 3D signs. */
  skills: [
    {
      key: "design",
      label: "Design",
      pillar: "Interface Craft & UX",
      items: ["Interfaces & UX", "Design Systems", "Human-in-the-Loop Craft", "Interactive Prototyping"],
    },
    {
      key: "code",
      label: "Code",
      pillar: "AI, Systems & Infra",
      items: ["AI Agent Workflows", "Reliability & Guardrails", "Full-Stack Engineering", "Billing & Production Infra"],
    },
    {
      key: "product",
      label: "Product",
      pillar: "0→1 Product & Growth",
      items: ["0→1 Product Strategy", "Rapid Scoping", "Monetization Flows", "Launch & Discoverability"],
    },
  ],

  email: "namansharma99680@gmail.com",
  socials: [
    { key: "linkedin", label: "LinkedIn", short: "in", handle: "/in/naman-sharma-dev98", url: "https://www.linkedin.com/in/naman-sharma-dev98/" },
    { key: "x", label: "X", short: "x", handle: "@the_growing_up", url: "https://x.com/the_growing_up" },
  ],

  /** Shown on the display on the pole. */
  city: "Bengaluru",
  region: "Karnataka",
  country: "India",
  countryCode: "IN",
  timezone: "Asia/Kolkata",
  /** Live weather coordinates for Bengaluru. */
  weather: { lat: 12.97, lon: 77.59 } as null | { lat: number; lon: number },
  song: { title: "Lo-Fi Beats to Ship To", artist: "Deep Work Radio" },

  blog: {
    title: "Notes",
    intro: "Notes on AI-native product building, agent reliability, and shipping 0→1 software.",
  },

  whenToUse: [
    "Evaluating Naman Sharma for Founding Engineer, AI Product Engineer, or 0→1 AI Product Lead roles (with strong product design and frontend craft).",
    "Researching Tandem at Joveo (prompt-to-hire AI recruiting agent with strict human-in-the-loop guardrails, WhatsApp recruiter agent, and Stripe credit-wallet billing).",
    "Inspecting open-source AI agent reliability and evaluation tools: Selective Escalation Framework (BYOK TypeScript eval harness) and AgentShopper (Shopify Storefront UCP / Shop MCP mystery shopper).",
    "Citing practical writing on human-in-the-loop AI UX, agent autonomy boundaries, spec-driven AI product loops, and the frontend-to-product engineering shift.",
    "Finding verified contact details, social profiles, and canonical links for Naman Sharma in Bengaluru, India.",
  ],
};

export const hats: Hat[] = [
  {
    id: "ai",
    short: "AI & Systems",
    label: "AI & Systems",
    focusId: "skill:code",
    color: "#2F7BFF",
    shade: "#184FC4",
    tint: "rgba(47, 123, 255, 0.08)",
    line: "I build AI workflows that know when to act, when to pause for a human, and how to show their reasoning.",
    keywords: ["Agent Loops", "HITL Guardrails", "Eval Harnesses", "MCP & Tool Use", "Trace Diffing"],
  },
  {
    id: "product",
    short: "Product",
    label: "Product",
    focusId: "skill:product",
    color: "#F46EB0",
    shade: "#C43B82",
    tint: "rgba(244, 110, 176, 0.08)",
    line: "I figure out what is worth building first, define clean user flows, and carry products from zero to launch.",
    keywords: ["0→1 Strategy", "Prompt-to-Outcome UX", "Spec-Driven Velocity", "Rapid Prototyping", "Scoping"],
  },
  {
    id: "infra",
    short: "Infra",
    label: "Infrastructure",
    focusId: "work",
    color: "#12B886",
    shade: "#0A8761",
    tint: "rgba(18, 184, 134, 0.08)",
    line: "I wire up the unglamorous plumbing that keeps software alive, from billing and spend limits to smooth releases.",
    keywords: ["Stripe & Credit Ledgers", "Spend Guardrails", "Rate Limiting", "Postgres", "CI/CD & Cloud"],
  },
  {
    id: "de",
    short: "Design & UX",
    label: "Design & Craft",
    focusId: "skill:design",
    color: "#8E6BFF",
    shade: "#5E3DD1",
    tint: "rgba(142, 107, 255, 0.09)",
    line: "I sweat the interface details and interaction craft—turning rough ideas into software people immediately trust.",
    keywords: ["Design Systems", "Interaction Craft", "Next.js & React", "3D & Canvas", "Mobile Web"],
  },
  {
    id: "growth",
    short: "Growth",
    label: "Growth & Launch",
    focusId: "blog",
    color: "#F59E0B",
    shade: "#C27204",
    tint: "rgba(245, 158, 11, 0.09)",
    line: "I shape the public story around the product, from landing pages and clear docs to search, AI discoverability, and demos.",
    keywords: ["SEO & AEO", "llms.txt", "Launch Writing", "Product Demos", "Docs & Positioning"],
  },
];

export const projects: Project[] = [
  {
    name: "Tandem",
    tagline: "Prompt-to-hire AI recruiting platform taken 0→1 to public launch and mobile web.",
    color: "#4C8DFF",
    year: "2026",
    role: "Product, Design & Engineering Lead · Joveo",
    builtWith: ["Next.js", "TypeScript", "Design Systems", "Stripe", "WhatsApp Agent"],
    description:
      "Led Tandem from early demo to public launch in a lean two-person core team—architecting the chat-first workspace, structured agent cards, WhatsApp recruiter agent, Stripe credit-wallet billing, and GDPR / EU AI Act human-in-the-loop guardrails with zero auto-rejections.",
    primaryLink: { label: "Visit Tandem", href: "https://tandem.joveo.com" },
    secondaryLink: { label: "Case Study", href: "/blog/building-tandem" },
    images: ["/work/tandem-1.png", "/work/tandem-2.png", "/work/tandem-3.png", "/work/tandem-4.png"],
  },
  {
    name: "Selective Escalation Framework",
    tagline: "BYOK TypeScript eval harness and Next.js trace-diff inspector for agent calibration.",
    color: "#2ED3A6",
    year: "2026",
    role: "Creator · Open Source",
    builtWith: ["TypeScript", "Next.js", "LLM Evals", "OpenTelemetry"],
    description:
      "Open-source evaluation framework measuring agent calibration across 16 adversarial scenarios with deterministic and LLM-as-judge dual grading—benchmarking gemini-3.5-flash-lite (14/16), gemini-3.1-flash-lite (12/16), and nemotron-3.5-lightning (10/16).",
    primaryLink: { label: "Live Demo", href: "https://selectiveescalate.vercel.app" },
    images: [
      "/work/selective-1.png",
      "/work/selective-2.png",
      "/work/selective-3.png",
      "/work/selective-4.png",
    ],
  },
  {
    name: "AgentShopper",
    tagline: "AI mystery shopper and interactive replay tool with an Agent Readiness Score.",
    color: "#FF7AB6",
    year: "2026",
    role: "Creator · Full-Stack AI",
    builtWith: ["Next.js", "Shopify Shop MCP", "PostgreSQL", "Drizzle ORM", "Upstash Redis", "Turnstile"],
    description:
      "Built on Shopify's Storefront UCP / Shop MCP and Global Catalog to run 1 or 5 buyer personas against storefronts, complete with interactive replay, Agent Readiness scoring, Cloudflare Turnstile, and Upstash Redis rate-limiting.",
    primaryLink: { label: "Live Demo", href: "https://agentshopper.vercel.app" },
    images: [
      "/work/agentshopper-1.png",
      "/work/agentshopper-2.png",
      "/work/agentshopper-3.png",
      "/work/agentshopper-4.png",
    ],
  },
];

export const earlierWork: EarlierWork[] = [
  {
    title: "AI Developer Platform & Design System",
    company: "Joveo",
    outcome: "100+ internal users, 10× faster prototyping, NPS 32 → 67",
    period: "2023–25",
  },
  {
    title: "Flagship Revenue Product",
    company: "Joveo",
    outcome: "Architected & led frontend driving 12% of company revenue",
    period: "2022–25",
  },
  {
    title: "Logistics & FinTech Dashboards",
    company: "OfBusiness",
    outcome: "40% faster portal workflows, 60% faster onboarding, +35% approvals",
    period: "2021–22",
  },
];

export const careers: CareerStop[] = [
  {
    id: "joveo",
    company: "Joveo",
    role: "Technical Lead",
    period: "2022 — Present",
    location: "Bengaluru, India",
    color: "#2F7BFF",
    shade: "#184FC4",
    current: true,
    headline: "Leading Tandem 0→1, internal AI platform, and flagship revenue software.",
    summary:
      "Leading product and engineering for Tandem—taking a prompt-to-hire AI recruiting agent from early prototype to public launch and mobile web in a two-person core team. Previously built Joveo's internal AI Developer Platform & Design System (100+ users, NPS 32 → 67) and architected a flagship revenue product driving 12% of company revenue.",
    highlights: [
      "Tandem 0→1 launch (chat + structured UI, WhatsApp agent, Stripe credit ledger, EU AI Act HITL guardrails)",
      "AI Developer Platform & Design System (100+ internal users, 10× faster prototyping, NPS 32 → 67)",
      "Flagship revenue product driving 12% of company revenue",
    ],
    link: { label: "Read Tandem Case Study", href: "/blog/building-tandem" },
    roles: [
      {
        title: "Technical Lead",
        period: "2025 — Present",
        current: true,
        headline: "Leading Tandem 0→1 — from early prototype to public launch and mobile web.",
        summary:
          "Leading product and engineering for Tandem in a lean two-person core team—architecting the chat-first workspace, structured agent cards, WhatsApp recruiter agent, Stripe credit-wallet billing, and GDPR / EU AI Act human-in-the-loop guardrails with zero auto-rejections.",
        highlights: [
          "Tandem 0→1 public launch",
          "WhatsApp recruiter agent",
          "Stripe credit-wallet billing",
          "EU AI Act / GDPR HITL guardrails",
        ],
        link: { label: "Read Tandem Case Study", href: "/blog/building-tandem" },
      },
      {
        title: "Senior Software Engineer",
        period: "2024 — 2025",
        headline: "Built Joveo's internal AI Developer Platform & Design System.",
        summary:
          "Led architecture and adoption across engineering teams—accelerating prototyping 10× for 100+ internal users and lifting platform NPS from 32 to 67 while scaling core frontend infrastructure.",
        highlights: [
          "100+ internal users",
          "10× faster prototyping",
          "NPS 32 → 67",
          "AI Developer Platform & Design System",
        ],
      },
      {
        title: "Software Engineer",
        period: "2022 — 2024",
        headline: "Architected and scaled Joveo's flagship revenue product.",
        summary:
          "Joined as a Software Engineer and helped architect and lead the frontend for a flagship product driving 12% of company revenue—building the product sense and engineering velocity behind two consecutive promotions.",
        highlights: [
          "12% of company revenue",
          "Flagship product frontend",
          "Core web engineering",
        ],
      },
    ],
  },
  {
    id: "ofbusiness",
    company: "OfBusiness",
    role: "Software Engineer",
    period: "2021 — 2022",
    location: "Gurugram, India",
    color: "#12B886",
    shade: "#0A8761",
    headline: "High-speed B2B logistics and fintech workflows at scale.",
    summary:
      "Built core logistics and fintech dashboards powering high-volume B2B commerce and credit operations—turning dense operational portals into fast, reliable tools that teams could move through without friction.",
    highlights: [
      "40% faster portal workflows",
      "60% faster onboarding",
      "+35% approval throughput",
      "Logistics & FinTech dashboards",
    ],
  },
  {
    id: "zostel",
    company: "Zostel",
    role: "Software Engineering Intern",
    period: "Internship",
    location: "India",
    color: "#F59E0B",
    shade: "#C27204",
    headline: "Where shipping real user-facing software started.",
    summary:
      "Got my first taste of production engineering at India's iconic backpacker hostel and travel network—working on real customer-facing web flows, learning to ship quickly in a lean startup environment, and discovering how much interface quality shapes user trust.",
    highlights: [
      "First production web features",
      "Consumer travel flows",
      "Startup velocity & ownership",
    ],
  },
];
