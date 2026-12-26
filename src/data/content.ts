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
    "I build full-stack, AI and computer-vision projects, from restaurant operations platforms to real-time exercise tracking on edge hardware. Currently also a Security Analyst Intern at Rex Cyber Solutions.",
  // Canonical deployed URL (used for SEO + Open Graph). No trailing slash.
  url: "https://portfolio-red-eight-ga453xodim.vercel.app",
  // Used for the OG/Twitter card description and meta description.
  description:
    "Samarthya Dev Gupta — Electronics & Computer Engineering undergrad at Thapar building full-stack web, machine learning and computer vision projects.",
  location: "Patiala, India",
};

export const links = {
  github: "https://github.com/SamarthyaOfficial",
  linkedin: "https://www.linkedin.com/in/samarthya-d-gupta-45b47628b/",
  email: "sgupta4_be23@thapar.edu",
  // PDF lives in public/.
  resume: "/Samarthya_Dev_Gupta_Resume.pdf",
};

export const about: string[] = [
  "I'm an Electronics & Computer Engineering undergrad at Thapar Institute who likes building things that ship. My work spans full-stack web platforms, machine learning, computer vision and the sensors that feed them.",
  "Lately I've been building DineCentral, a multi-branch restaurant operations platform, and PARAKH, an ML-based adulteration detection system that I lead as Project Lead and pitched to Y Combinator. Alongside that, I'm learning web security as a Security Analyst Intern.",
];

export type Experience = {
  role: string;
  org: string;
  period: string;
  points: string[];
};

export const experience: Experience[] = [
  {
    role: "Security Analyst Intern",
    org: "Rex Cyber Solutions",
    period: "Sept 2026 – Present",
    points: [
      "Completed structured coursework in cybersecurity fundamentals: the CIA triad, authentication and authorisation, access control, common attack types and basic network security.",
      "Performed attacks on demo sites and found various vulnerabilities.",
      "Completed PortSwigger labs using tools such as Burp Suite.",
    ],
  },
  {
    role: "Technical Analyst",
    org: "Team FATEH & Team OORJA",
    period: "Dec 2023 – Dec 2024",
    points: [
      "Designed an RTD safety circuit for a Formula Student EV in KiCad.",
      "Analysed sensor and telemetry data across two engineering platforms.",
    ],
  },
];

export type Project = {
  title: string;
  pitch: string;
  period: string;
  description: string;
  tags: string[];
  demo?: string;
  github?: string;
};

export const projects: Project[] = [
  {
    title: "DineCentral",
    pitch: "Full-stack restaurant operations management platform.",
    period: "Oct 2026 – Present",
    description:
      "A multi-branch platform with separate interfaces for customers, kitchen, counter, riders and managers, covering ordering, delivery tracking, attendance and sales dashboards. JWT and role-based access control, live tracking over Server-Sent Events, WebSocket kitchen chat, mood-based dish search with pgvector and a health-aware food assistant.",
    tags: ["React", "TypeScript", "Java 21", "Spring Boot", "PostgreSQL", "pgvector", "Docker"],
    demo: "https://dine-central-delta.vercel.app",
    github: "https://github.com/SamarthyaOfficial/DineCentral",
  },
  {
    title: "GymSense",
    pitch: "Real-time exercise tracking with computer vision on the edge.",
    period: "Jan 2026",
    description:
      "Runs pose estimation entirely on an NVIDIA Jetson Nano, counting reps and flagging form faults from joint-angle geometry. A pluggable pose backend lets the same rep-counting engine run on the Jetson GPU or a laptop CPU, with a Flask dashboard at 29 FPS.",
    tags: ["Python", "Jetson Nano", "TensorRT", "CUDA", "PoseNet", "MediaPipe", "OpenCV", "Flask"],
    github: "https://github.com/SamarthyaOfficial/GymSense",
  },
  {
    title: "PARAKH",
    pitch: "ML-based adulteration detection system.",
    period: "Jan 2026 – Present",
    description:
      "An end-to-end pipeline from Arduino sensors through PySerial ingestion and data cleaning to a KNN classifier for binary classification. I lead the project end to end and pitched it to Y Combinator.",
    tags: ["Python", "scikit-learn", "PySerial", "Arduino", "FDC1004", "DS18B20"],
  },
  {
    title: "ClickStream Analytics",
    pitch: "Event ingestion API and dashboard.",
    period: "Jul 2026 – Present",
    description:
      "A Node.js/Express REST API that ingests click and session events into MongoDB, with a React dashboard for session metrics and a click heatmap.",
    tags: ["Node.js", "Express", "MongoDB", "React", "Vercel", "Render"],
    demo: "https://clickstream-analytics-pi.vercel.app/",
    github: "https://github.com/SamarthyaOfficial/clickstream-analytics",
  },
];

export type SkillGroup = { label: string; items: string[] };

export const skills: SkillGroup[] = [
  { label: "Programming", items: ["Python", "Java", "TypeScript / JavaScript"] },
  {
    label: "AI & ML",
    items: ["scikit-learn", "Embeddings & vector search", "LLM integration", "Prompt engineering", "Generative AI"],
  },
  {
    label: "Data & Analytics",
    items: ["SQL (PostgreSQL)", "MS Excel", "Data cleaning & analysis", "Reporting & dashboards"],
  },
  {
    label: "Tools & Platforms",
    items: ["Spring Boot", "React", "Git & GitHub", "Docker", "Postman", "Vercel", "Render"],
  },
];

export type Credential = { title: string; detail: string; meta?: string };

export const education: Credential[] = [
  {
    title: "Thapar Institute of Engineering & Technology",
    detail: "B.E., Electronics and Computer Engineering · CGPA 7.87",
    meta: "Aug 2023 – Jul 2027",
  },
  {
    title: "Ann Mary School, Dehradun",
    detail: "Class XII (ICSE) · 93.6%",
    meta: "Batch of 2022",
  },
];

export const certifications: Credential[] = [
  {
    title: "NVIDIA Deep Learning Institute",
    detail:
      "Building RAG Agents with LLMs; Building LLM Applications with Prompt Engineering; Getting Started with Deep Learning (Sep 2025); Getting Started with AI on Jetson Nano (Feb 2026)",
  },
  {
    title: "Cisco Networking Academy",
    detail: "Introduction to Cybersecurity",
    meta: "Sep 2026",
  },
];

export const achievements: string[] = [
  "SOF Olympiads, including the IMO",
  "Inter-house chess competition finalist (all 5 sections)",
  "Abacus Level 5 with inter-state representation",
];

// Smooth-scroll anchor targets used by the nav. `id` must match each <section id>.
export const navItems = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];
