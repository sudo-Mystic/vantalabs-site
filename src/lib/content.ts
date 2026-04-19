import type { NavLink, ProcessStep, ServiceItem, WorkItem } from "@/types/site";

export const navLinks: NavLink[] = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export const services: ServiceItem[] = [
  {
    title: "Product Strategy",
    description:
      "Discovery workshops, product framing, and roadmap slicing to ship outcomes quickly.",
    outcomes: ["Validated direction", "Clear milestones", "Reduced delivery risk"],
  },
  {
    title: "Web Experience Engineering",
    description:
      "Performance-focused websites and web apps with modern UI architecture and strong DX.",
    outcomes: ["Fast Core Web Vitals", "Accessible interfaces", "Scalable frontend code"],
  },
  {
    title: "Growth Systems",
    description:
      "Analytics, experimentation, and conversion flows designed to compound over time.",
    outcomes: ["Attribution clarity", "Higher conversion", "Experiment velocity"],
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
