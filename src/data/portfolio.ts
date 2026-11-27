export type ProjectCategory =
  | "saas"
  | "infrastructure"
  | "web"
  | "open-source"
  | "experiments";

export type ProjectGlyph = "chat" | "chart" | "store" | "terminal" | "phone";

export interface Project {
  slug: string;
  title: string;
  summary: string;
  year: string;
  category: ProjectCategory;
  tags: string[];
  github: string;
  demo?: string;
  stars?: number;
  forks?: number;
  featured?: boolean;
  glyph: ProjectGlyph;
  banner?: string;
  bannerFit?: "cover" | "contain";
}

export type RoadmapStatus = "completed" | "current" | "planned";

export interface RoadmapStage {
  title: string;
  project: string;
  period: string;
  stack: string;
  summary: string;
  highlights: string[];
  status: RoadmapStatus;
  progress: number;
  image?: string;
  imageAlt?: string;
  href?: string;
  hrefLabel?: string;
}

export const site = {
  name: "Mas Ipan",
  handle: "promptdrake",
  brand: "promptdrake",
  role: "Backend developer and founder of Aisbir Cloud Nusantara",
  tagline:
    "Backend developer, Linux enthusiast, and founder of Aisbir Cloud Nusantara.",
  description:
    "I'm Mas Ipan (promptdrake), a backend developer and Linux enthusiast from Indonesia. I build cloud hosting, backend systems, and automation tools.",
  email: "support@aisbirnusantara.com",
  location: "Indonesia · UTC+7",
  avatar: "/assets/avatar.png",
  company: "Aisbir Cloud Nusantara",
  github: "https://github.com/promptdrake",
  instagram: "https://instagram.com/aisbirnusantara",
  website: "https://aisbirnusantara.com",
  koFi: "https://ko-fi.com/promptdrake",
  source: "https://github.com/promptdrake",
};

export const projects: Project[] = [
  {
    slug: "poppydesk",
    title: "PoppyDesk",
    summary:
      "A multi-account team inbox SaaS that brings WhatsApp, Telegram, and shared conversations into one web workspace.",
    year: "2026",
    category: "saas",
    tags: ["Vue 3", "Go", "MySQL", "WebSocket"],
    github: "https://github.com/promptdrake/PoppyDesk",
    demo: "https://poppy-desk.vercel.app",
    featured: true,
    glyph: "chat",
    banner: "/assets/projects/poppydesk.png",
    bannerFit: "cover",
  },
  {
    slug: "ptero-monit",
    title: "Pterodactyl Monitor",
    summary:
      "A lightweight dashboard for monitoring Pterodactyl Wings nodes with live CPU and memory data, Docker stats, and webhook alerts.",
    year: "2026",
    category: "infrastructure",
    tags: ["Node.js", "TypeScript", "SQLite", "Webhooks"],
    github: "https://github.com/promptdrake/ptero-monit",
    glyph: "chart",
    banner: "/assets/projects/ptero-monit.png",
    bannerFit: "contain",
  },
  {
    slug: "kubucashier",
    title: "KubuCashier",
    summary:
      "A point-of-sale system built with Python and Qt6, designed for dual-monitor cashier setups.",
    year: "2025",
    category: "open-source",
    tags: ["Python", "Qt6", "POS", "Dual monitor"],
    github: "https://github.com/promptdrake/kubucashier",
    stars: 9,
    forks: 2,
    glyph: "store",
    banner: "/assets/projects/kubucashier.png",
    bannerFit: "cover",
  },
  {
    slug: "astrojs-aisbirnusantara",
    title: "Aisbir Cloud landing",
    summary:
      "The Astro landing page for Aisbir Cloud Nusantara, built to present hosting, Pterodactyl, and domain services.",
    year: "2025",
    category: "web",
    tags: ["Astro", "Landing page", "Hosting", "Deployment"],
    github: "https://github.com/promptdrake/astrojs-aisbirnusantara",
    demo: "https://aisbirnusantara.com",
    stars: 1,
    forks: 1,
    glyph: "terminal",
    banner: "/assets/projects/aisbir-landing.jpg",
    bannerFit: "cover",
  },
  {
    slug: "notification-hook-phone",
    title: "Notification hook",
    summary:
      "A small Kotlin experiment for wiring Android notifications into personal automation workflows.",
    year: "2026",
    category: "experiments",
    tags: ["Kotlin", "Android", "Automation"],
    github: "https://github.com/promptdrake/notification-hook-phone",
    glyph: "phone",
    banner: "/assets/projects/notification-hook.png",
    bannerFit: "contain",
  },
];

export const roadmap: RoadmapStage[] = [
  {
    title: "Minecraft server development",
    project: "Elite SMP (Bor SMP)",
    period: "2018 — 2023",
    stack: "NukkitX · Minecraft addons",
    summary:
      "Built and operated the Elite SMP Minecraft community from the ground up. I used NukkitX for server software and plugin work, shipped custom Minecraft addons, and kept the world running across multiple seasons while learning Linux, performance tuning, and community operations.",
    highlights: [
      "NukkitX server",
      "Custom addons",
      "Multi-season operations",
      "Community building",
    ],
    status: "completed",
    progress: 100,
    image: "/assets/elite-smp.png",
    imageAlt: "Elite SMP logo",
    href: "https://lively-lebkuchen-9a6d09.netlify.app/",
    hrefLabel: "Visit server site",
  },
  {
    title: "Sumshiiy was born",
    project: "Sumshiiy",
    period: "2023 — 2024",
    stack: "Telegram · Web · Node.js · PHP · Go",
    summary:
      "Launched Sumshiiy as a Telegram-first SaaS product and built the connected web experience. The work covered bot flows, a web dashboard, and backend services across Node.js, PHP, and Go, plus the product operations needed to keep the service moving.",
    highlights: [
      "Telegram SaaS",
      "Web dashboard",
      "Node.js / PHP / Go",
      "Product operations",
    ],
    status: "completed",
    progress: 100,
    image: "/assets/sumshiiy.svg",
    imageAlt: "Sumshiiy logo",
  },
  {
    title: "Aisbir Cloud rebrand",
    project: "Aisbir Cloud",
    period: "2024 — 2025",
    stack: "Pterodactyl · Hosting operations",
    summary:
      "Rebranded the hosting business as Aisbir Cloud and added Pterodactyl game server hosting to the product line. This phase focused on provisioning workflows, panel operations, and a clearer hosting offer for Indonesian users.",
    highlights: [
      "Rebrand",
      "Pterodactyl hosting",
      "Provisioning",
      "Panel operations",
    ],
    status: "completed",
    progress: 100,
    image: "/assets/aisbir-cloud-nusantara.webp",
    imageAlt: "Aisbir Cloud logo",
  },
  {
    title: "Aisbir Cloud Nusantara rebrand",
    project: "Aisbir Cloud Nusantara",
    period: "2025 — 2026",
    stack: "DirectAdmin · Pterodactyl · Domains",
    summary:
      "Rebranded as Aisbir Cloud Nusantara and expanded into a full hosting provider: DirectAdmin web hosting, Pterodactyl game servers, and domain registration. The current stack includes the public Astro site, client portal, status page, docs, and AI-assisted domain search.",
    highlights: [
      "DirectAdmin hosting",
      "Pterodactyl",
      "Domain registration",
      "AI-assisted portal",
    ],
    status: "current",
    progress: 86,
    image: "/assets/aisbir-cloud-nusantara.webp",
    imageAlt: "Aisbir Cloud Nusantara logo",
    href: "https://aisbirnusantara.com",
    hrefLabel: "Visit aisbirnusantara.com",
  },
];

export const skillGroups = [
  {
    title: "Frontend",
    items: ["Astro", "Vue 3", "React", "TypeScript", "JavaScript"],
  },
  {
    title: "Backend",
    items: ["Go", "PHP", "Laravel", "Node.js", "Python", "REST APIs"],
  },
  {
    title: "Infrastructure",
    items: [
      "Linux",
      "Docker",
      "Nginx",
      "Cloudflare",
      "Pterodactyl",
      "DirectAdmin",
    ],
  },
  {
    title: "Data",
    items: ["MySQL", "PostgreSQL", "Redis", "SQLite", "Supabase"],
  },
];

export const navigation = [
  { label: "About", href: "#about" },
  { label: "Academic", href: "#education" },
  { label: "Projects", href: "#projects" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "Contact", href: "#contact" },
];
