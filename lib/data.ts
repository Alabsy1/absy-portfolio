import { Code2, LayoutDashboard, Bot, Palette, Zap, Cpu, BarChart3, Globe, LucideIcon } from "lucide-react";

export interface Metric {
  label: string;
  value: string;
}

export interface Service {
  id: string;
  title: string;
  subtitle: string;
  description: string;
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
    description: "High-performance Next.js architectures built for speed, SEO, and seamless user conversion.",
    icons: [Code2, Globe, Zap],
    metrics: [
      { label: "Lighthouse", value: "100" },
      { label: "TTFB", value: "<150ms" }
    ],
    color: "#00d4ff",
    tags: ["Next.js", "TypeScript", "Tailwind", "Node.js"]
  },
  {
    id: "erp",
    title: "Custom ERP Systems",
    subtitle: "Operational Intelligence",
    description: "Advanced management platforms tailored for hospitality and enterprise. Built on robust Frappe/Python logic.",
    icons: [LayoutDashboard, BarChart3, Cpu],
    metrics: [
      { label: "Efficiency", value: "+40%" },
      { label: "Uptime", value: "99.9%" }
    ],
    color: "#7c3aed",
    tags: ["Frappe", "Python", "MariaDB", "Real-time"]
  },
  {
    id: "bots",
    title: "Intelligent Bots",
    subtitle: "Autonomous Automation",
    description: "Specialized Telegram & WhatsApp agents using OCR and AI for accounting and inventory automation.",
    icons: [Bot, Cpu, Zap],
    metrics: [
      { label: "OCR Accuracy", value: "98%" },
      { label: "Latency", value: "Low" }
    ],
    color: "#059669",
    tags: ["Python", "OpenCV", "LLM", "Automated"]
  },
  {
    id: "ux",
    title: "UI/UX Design",
    subtitle: "Visual Excellence",
    description: "Premium, conversion-focused design systems that elevate your brand and engage your audience.",
    icons: [Palette, Zap, Globe],
    metrics: [
      { label: "Retention", value: "High" },
      { label: "Design", value: "Custom" }
    ],
    color: "#f59e0b",
    tags: ["Figma", "Branding", "Motion", "Systems"]
  }
];
