import { Code2, LayoutDashboard, Bot, Palette, Zap, Cpu, BarChart3, Globe, Sparkles, Brain, LucideIcon } from "lucide-react";

export interface Metric {
  label: string;
  value: string;
}

export interface Service {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  icons: LucideIcon[];
  metrics: Metric[];
  color: string;
  tags: string[];
}

export const services: Service[] = [
  {
    id: "web",
    title: "Web Solutions",
    subtitle: "Engineering Scalable Ecosystems",
    description:
      "High-performance Next.js and React architectures built for speed, SEO dominance, and seamless user conversion. Every millisecond is engineered to perform.",
    highlights: [
      "Sub-100ms server response times",
      "Lighthouse 100/100 scores guaranteed",
      "Pixel-perfect responsive design",
      "Integrated payment & booking flows",
    ],
    icons: [Code2, Globe, Zap],
    metrics: [
      { label: "Lighthouse", value: "100" },
      { label: "Response", value: "<100ms" },
    ],
    color: "#00d4ff",
    tags: ["Next.js", "React", "TypeScript", "Tailwind", "Node.js"],
  },
  {
    id: "erp",
    title: "Custom ERP Systems",
    subtitle: "Operational Intelligence",
    description:
      "Enterprise-grade management platforms built on Frappe and Python — designed for hospitality, retail, and multi-branch operations that demand real-time visibility and control.",
    highlights: [
      "Real-time inventory & POS sync",
      "Multi-branch unified management",
      "Automated financial reporting",
      "99.9% uptime SLA",
    ],
    icons: [LayoutDashboard, BarChart3, Cpu],
    metrics: [
      { label: "Efficiency", value: "+40%" },
      { label: "Uptime", value: "99.9%" },
    ],
    color: "#7c3aed",
    tags: ["Frappe", "ERPNext", "Python", "MariaDB", "React"],
  },
  {
    id: "bots",
    title: "Intelligent Bots",
    subtitle: "Autonomous Automation",
    description:
      "AI-powered Telegram and WhatsApp agents using GPT Vision and custom ML models — automating accounting, inventory, and customer workflows around the clock.",
    highlights: [
      "94%+ OCR extraction accuracy",
      "Instant expense categorization",
      "Automated invoicing & reports",
      "24/7 autonomous operations",
    ],
    icons: [Bot, Brain, Zap],
    metrics: [
      { label: "OCR Accuracy", value: "94%+" },
      { label: "Time Saved", value: "8h/wk" },
    ],
    color: "#059669",
    tags: ["Python", "GPT Vision", "OpenCV", "Telegram API", "SQLite"],
  },
  {
    id: "ux",
    title: "UI/UX & Digital Design",
    subtitle: "Visual Excellence",
    description:
      "Conversion-focused design systems built in Figma — from user journey mapping to A/B-tested flows that turn visitors into customers and elevate brand perception.",
    highlights: [
      "User research & journey mapping",
      "Component-based design systems",
      "Interactive Figma prototyping",
      "A/B-tested conversion flows",
    ],
    icons: [Palette, Sparkles, Globe],
    metrics: [
      { label: "Retention", value: "+45%" },
      { label: "Design", value: "Custom" },
    ],
    color: "#f59e0b",
    tags: ["Figma", "Prototyping", "Branding", "Motion Design", "Systems"],
  },
];
