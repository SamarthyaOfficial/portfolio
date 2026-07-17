/**
 * Single source of truth for everything on the site.
 * Edit copy, links, projects, and skills here — components read from this file,
 * so you should never need to touch JSX to update content.
 */

export const site = {
  name: "Samarthya Dev Gupta",
  // Shown in the hero under the name and used as the page <title> suffix.
  title: "ENC undergrad @ Thapar | Software Developer",
  // 1–2 sentence intro shown in the hero.
  intro:
    "I build full-stack and mobile products end to end — from embedded sensors and IoT pipelines to polished React front-ends. I care about fast, accessible interfaces and clean, maintainable systems.",
  // Canonical URL of the deployed site (used for SEO + Open Graph). No trailing slash.
  // ↓ After the first Vercel deploy, replace this with your real URL and push again.
  url: "https://samarthya-portfolio.vercel.app",
  // Used for the OG/Twitter card description and meta description.
  description:
    "Samarthya Dev Gupta — Electronics & Computer Engineering undergrad at Thapar and software developer building full-stack web, mobile, and IoT products.",
  location: "Patiala, India",
};

export const links = {
  github: "https://github.com/SamarthyaOfficial",
  linkedin: "https://www.linkedin.com/in/samarthya-d-gupta-45b47628b/",
  email: "samarthyadevgupta7856@gmail.com",
  // Drop your PDF at public/resume.pdf, or point this at a hosted file.
  resume: "/resume.pdf",
};

export const about: string[] = [
  "I'm an Electronics & Computer Engineering (ENC) undergrad at Thapar Institute who likes building things that ship. My work spans mobile apps, full-stack web platforms, and the hardware they sit on — and I enjoy owning a problem from the sensor all the way to the screen.",
  "Lately I've been building a cloud platform on top of an IoT food-safety device, a real-time clickstream analytics dashboard, and richly animated front-end experiences. The IoT platform leans on the Claude API to turn raw sensor data into plain-English reports anyone can act on.",
  "I'm strongest in TypeScript/React and Java/Spring Boot, comfortable across the stack, and happiest when the result is fast, accessible, and genuinely useful.",
];

export type Project = {
  title: string;
  pitch: string;
  description: string;
  tags: string[];
  demo?: string;
  github?: string;
  // Marks the duplicate-me template card so it can be styled/handled differently.
  placeholder?: boolean;
};

export const projects: Project[] = [
  {
    title: "Cloud Fleet Management Platform",
    pitch: "A live dashboard over an IoT milk-adulteration detection device.",
    description:
      "A Spring Boot + React platform sitting on top of an ESP32 device with a capacitive sensor and an on-device TinyML classifier. Multi-tenant auth, live quality dashboards, and real-time alerts — plus Claude-generated plain-English reports from raw sensor data.",
    tags: ["Spring Boot", "React", "ESP32", "TinyML", "PostgreSQL", "Claude API"],
  },
  {
    title: "Clickstream Analytics",
    pitch: "A real-time dashboard for tracking and visualizing user clickstream events.",
    description:
      "An analytics platform that captures page views, clicks, and session activity and turns them into live, filterable dashboards — traffic trends, top pages, and user-journey funnels — so how people actually move through a product is visible at a glance.",
    tags: ["Next.js", "React", "TypeScript", "Data Visualization", "Analytics"],
    demo: "https://clickstream-analytics-pi.vercel.app/",
  },
  {
    title: "Apex — Porsche Landing",
    pitch: "A cinematic Porsche landing-page experience, rebuilt from scratch.",
    description:
      "A pixel-crafted recreation of a premium automotive landing page — full-bleed hero visuals, scroll-triggered reveals, and fluid motion — built to push layout, animation, and responsive design on the front end.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Responsive UI", "Animation"],
    demo: "https://project-porsche.vercel.app/",
  },
];

export type SkillGroup = { label: string; items: string[] };

export const skills: SkillGroup[] = [
  {
    label: "Languages",
    items: ["Java", "JavaScript / TypeScript", "Python", "Swift", "Kotlin"],
  },
  { label: "Frontend", items: ["React", "React Native", "Next.js"] },
  { label: "Backend", items: ["Spring Boot", "Node.js"] },
  {
    label: "Tools / Other",
    items: ["Git", "Supabase", "PostgreSQL", "REST APIs"],
  },
];

// Smooth-scroll anchor targets used by the nav. `id` must match each <section id>.
export const navItems = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];
