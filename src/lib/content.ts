import type { NavLink, ProcessStep, ServiceItem, WorkItem } from "@/types/site";

export const navLinks: NavLink[] = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export const services: ServiceItem[] = [
  {
    title: "Web Development",
    description:
      "Performance-focused websites and custom web applications powered by modern frontend architectures.",
    outcomes: ["Blazing fast Core Web Vitals", "Responsive UI/UX", "Scalable component systems"],
  },
  {
    title: "Mobile App Development",
    description:
      "Native and cross-platform mobile applications engineered for high performance and native feel.",
    outcomes: ["iOS & Android deployment", "Offline capability", "Native device integration"],
  },
  {
    title: "Cloud & Managed Hosting",
    description:
      "Enterprise-grade cloud deployments and managed infrastructure ensuring 99.9% uptime and security.",
    outcomes: ["Automated scaling", "DDoS protection", "Zero-downtime deployments"],
  },
  {
    title: "DevOps & Infrastructure",
    description:
      "Streamlined CI/CD automation, edge networks, and container orchestration for modern software life cycles.",
    outcomes: ["Rapid release cadence", "Immutable infrastructure", "Automated rollbacks"],
  },
  {
    title: "UI/UX & Product Design",
    description:
      "Data-driven interface design and brand systems that drive engagement, accessibility, and delight.",
    outcomes: ["High-conversion workflows", "WCAG compliance", "Cohesive design tokens"],
  },
  {
    title: "SEO & Growth Systems",
    description:
      "Technical search engine optimization paired with advanced analytics to build compounding organic growth.",
    outcomes: ["Improved organic ranking", "Granular attribution", "A/B testing architecture"],
  },
];

export const featuredWork: WorkItem[] = [
  {
    title: "Atlas Health Platform",
    category: "SaaS Redesign",
    summary: "Replatformed patient onboarding flow with a privacy-first UX.",
    impact: "-34% drop-off in first-session onboarding",
  },
  {
    title: "Northline Commerce",
    category: "Ecommerce Revamp",
    summary: "Rebuilt storefront architecture and launched conversion-focused templates.",
    impact: "+22% conversion within 8 weeks",
  },
  {
    title: "SignalOps Dashboard",
    category: "B2B Product",
    summary: "Designed and shipped a modular dashboard for operations visibility.",
    impact: "3x faster release cadence for analytics modules",
  },
];

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Align",
    description: "Clarify business outcomes, user jobs, and constraints with stakeholders.",
  },
  {
    step: "02",
    title: "Design",
    description: "Prototype interaction patterns and define a durable design and code system.",
  },
  {
    step: "03",
    title: "Build",
    description: "Ship production-ready increments with quality gates and measurable impact.",
  },
];
