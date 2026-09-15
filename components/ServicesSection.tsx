"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  Code2,
  LayoutDashboard,
  Bot,
  Palette,
  Zap,
  ArrowRight,
  CheckCircle2,
  Shield,
  Clock,
  TrendingUp,
  Workflow,
  Server,
  type LucideIcon,
} from "lucide-react";

/* ── Data ────────────────────────────────────────────────────── */

interface Capability {
  id: string;
  label: string;
  icon: LucideIcon;
  color: string;
  title: string;
  subtitle: string;
  description: string;
  metrics: { label: string; value: string; icon: LucideIcon }[];
  techStack: { name: string; role: string }[];
  impacts: string[];
}

const capabilities: Capability[] = [
  {
    id: "web",
    label: "Web Solutions",
    icon: Code2,
    color: "#00d4ff",
    title: "Website Development & Web Architecture",
    subtitle: "Next.js · React · Node.js",
    description:
      "From high-performance custom websites and landing pages to complex full-stack web applications — we engineer blazing-fast digital experiences with Next.js and React. Every build is tuned for sub-100ms response times, perfect Lighthouse scores, and conversion funnels that turn visitors into customers.",
    metrics: [
      { label: "Lighthouse Score", value: "100/100", icon: TrendingUp },
      { label: "Server Response", value: "<100ms", icon: Zap },
      { label: "Uptime SLA", value: "99.95%", icon: Shield },
      { label: "Core Web Vitals", value: "All Green", icon: CheckCircle2 },
    ],
    techStack: [
      { name: "Next.js", role: "App Router & SSR" },
      { name: "React 19", role: "UI Runtime" },
      { name: "TypeScript", role: "Type Safety" },
      { name: "Tailwind CSS", role: "Design System" },
      { name: "Node.js", role: "API Layer" },
      { name: "Vercel", role: "Edge Deployment" },
    ],
    impacts: [
      "Custom websites, landing pages, and full-stack web apps",
      "Pixel-perfect responsive design across all devices",
      "Integrated payment, booking, and authentication flows",
      "SEO-optimized SSR for maximum organic reach",
    ],
  },
  {
    id: "erp",
    label: "Custom ERP & Managed Services",
    icon: LayoutDashboard,
    color: "#7c3aed",
    title: "Enterprise Systems & Managed SaaS",
    subtitle: "Frappe · ERPNext · Python · Managed Hosting",
    description:
      "We build enterprise-grade ERP and management platforms on Frappe — purpose-built for hospitality, retail, and multi-branch operations. Need us to run it? We also host, maintain, and support your system on a monthly subscription retainer — so you focus on operations, we handle the infrastructure.",
    metrics: [
      { label: "Operational Efficiency", value: "+40%", icon: TrendingUp },
      { label: "System Uptime", value: "99.9%", icon: Shield },
      { label: "Data Sync", value: "Real-time", icon: Clock },
      { label: "Support Model", value: "24/7", icon: Server },
    ],
    techStack: [
      { name: "Frappe Framework", role: "Core Platform" },
      { name: "ERPNext", role: "Business Modules" },
      { name: "Python", role: "Business Logic" },
      { name: "MariaDB", role: "Database Engine" },
      { name: "React", role: "Custom Dashboards" },
      { name: "Redis", role: "Cache & Queues" },
    ],
    impacts: [
      "Managed hosting, maintenance, and monthly support retainer",
      "Real-time inventory & POS sync across all branches",
      "Automated financial reporting and tax compliance",
      "Custom module development for niche operational needs",
    ],
  },
  {
    id: "bots",
    label: "AI Bots & Automation",
    icon: Bot,
    color: "#059669",
    title: "Intelligent Automation Agents",
    subtitle: "Python · GPT Vision · Telegram API",
    description:
      "We deploy AI-powered Telegram and WhatsApp bots that handle real operational work — OCR receipt scanning, expense categorization, inventory alerts, and autonomous reporting. Not toys. Production-grade agents that run 24/7.",
    metrics: [
      { label: "OCR Accuracy", value: "94%+", icon: CheckCircle2 },
      { label: "Weekly Time Saved", value: "8+ hrs", icon: Clock },
      { label: "Uptime", value: "24/7", icon: Shield },
      { label: "Error Rate", value: "<1%", icon: TrendingUp },
    ],
    techStack: [
      { name: "Python", role: "Core Engine" },
      { name: "GPT Vision", role: "OCR & Intelligence" },
      { name: "OpenCV", role: "Image Processing" },
      { name: "Telegram API", role: "Bot Interface" },
      { name: "SQLite", role: "Local Storage" },
      { name: "WhatsApp API", role: "Multi-Platform" },
    ],
    impacts: [
      "Instant expense categorization from receipt photos",
      "Automated invoicing and Excel/PDF report generation",
      "Real-time inventory alerts and reorder triggers",
      "Natural language queries for business data lookups",
    ],
  },
  {
    id: "ux",
    label: "UI/UX & Design",
    icon: Palette,
    color: "#f59e0b",
    title: "Conversion-Focused Design Systems",
    subtitle: "Figma · Prototyping · Brand Identity",
    description:
      "We design experiences that move people to action. From user research and journey mapping to component-based design systems in Figma — every pixel is placed with conversion intent and brand precision.",
    metrics: [
      { label: "User Retention", value: "+45%", icon: TrendingUp },
      { label: "Conversion Lift", value: "+32%", icon: TrendingUp },
      { label: "Design Iterations", value: "A/B Tested", icon: Workflow },
      { label: "Brand Consistency", value: "100%", icon: CheckCircle2 },
    ],
    techStack: [
      { name: "Figma", role: "Design Tool" },
      { name: "Framer", role: "Prototyping" },
      { name: "After Effects", role: "Motion Design" },
      { name: "Storybook", role: "Component Docs" },
      { name: "Tailwind", role: "Dev Handoff" },
      { name: "Principle", role: "Interaction Design" },
    ],
    impacts: [
      "User research and journey mapping for data-driven decisions",
      "Scalable component libraries with design tokens",
      "Interactive prototypes for stakeholder validation",
      "A/B-tested conversion flows with measurable ROI",
    ],
  },
];

/* ── Tech Node ───────────────────────────────────────────────── */

function TechNode({
  name,
  role,
  color,
  index,
}: {
  name: string;
  role: string;
  color: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{
        duration: 0.4,
        delay: index * 0.05,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="flex items-center gap-3 px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl border border-white/[0.06] bg-white/[0.02] hover:border-white/[0.12] hover:bg-white/[0.04] transition-all duration-300"
    >
      <div
        className="w-2 h-2 rounded-full flex-shrink-0"
        style={{ background: color, boxShadow: `0 0 8px ${color}60` }}
      />
      <div className="flex-1 min-w-0">
        <p className="font-display font-bold text-xs sm:text-sm text-white">
          {name}
        </p>
        <p className="font-body text-[9px] sm:text-[10px] text-[#8892a4] uppercase tracking-wider">
          {role}
        </p>
      </div>
    </motion.div>
  );
}

/* ── Main Component ──────────────────────────────────────────── */

export default function ServicesSection() {
  const [active, setActive] = useState(0);
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-100px" });
  const tabsRef = useRef<HTMLDivElement>(null);

  const cap = capabilities[active];

  const scrollToActiveTab = () => {
    if (!tabsRef.current) return;
    const activeBtn = tabsRef.current.children[active] as HTMLElement;
    if (activeBtn) {
      const containerRect = tabsRef.current.getBoundingClientRect();
      const btnRect = activeBtn.getBoundingClientRect();
      const scrollLeft =
        activeBtn.offsetLeft -
        containerRect.width / 2 +
        btnRect.width / 2;
      tabsRef.current.scrollTo({ left: scrollLeft, behavior: "smooth" });
    }
  };

  return (
    <section id="services" className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 transition-all duration-1000"
          style={{
            background: `radial-gradient(ellipse 50% 30% at 50% 10%, ${cap.color}08 0%, transparent 60%)`,
          }}
        />
      </div>

      <div className="relative max-w-[1400px] mx-auto px-5 sm:px-6 md:px-12 lg:px-20 py-24 sm:py-32 md:py-40">
        {/* ── Header ──────────────────────────────────────────── */}
        <div ref={headerRef} className="mb-12 sm:mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-4"
          >
            <div className="flex items-center gap-3">
              <div className="h-px w-12 bg-[#00d4ff]" />
              <span className="font-body text-[#00d4ff] text-sm tracking-[0.2em] uppercase">
                Capabilities
              </span>
            </div>
            <h2 className="font-display font-black text-white leading-[0.95] text-4xl md:text-6xl lg:text-7xl">
              Engineering Architecture
              <br />
              <span className="text-[#00d4ff]">& Solutions</span>
            </h2>
            <p className="font-body text-[#8892a4] text-sm sm:text-base md:text-lg mt-4 max-w-2xl leading-relaxed">
              We don&apos;t just write code — we architect scalable, high-performance
              ecosystems that drive real business growth. Select a capability
              to explore our engineering depth.
            </p>
          </motion.div>
        </div>

        {/* ── Tabs: Horizontal scroll on mobile, vertical on desktop ── */}
        <div
          ref={tabsRef}
          className="flex lg:flex-col gap-2 sm:gap-3 overflow-x-auto lg:overflow-visible pb-3 lg:pb-0 scrollbar-hide -mx-5 px-5 sm:mx-0 sm:px-0 mb-6 lg:mb-0"
        >
          {capabilities.map((c, i) => {
            const isActive = i === active;
            const Icon = c.icon;
            return (
              <button
                key={c.id}
                onClick={() => {
                  setActive(i);
                  setTimeout(scrollToActiveTab, 50);
                }}
                className="group/tab relative flex-shrink-0 lg:flex-shrink lg:w-full text-left"
              >
                {/* Active glow */}
                {isActive && (
                  <motion.div
                    layoutId="tab-glow"
                    className="absolute -inset-px rounded-xl sm:rounded-2xl opacity-100 pointer-events-none"
                    style={{
                      background: `linear-gradient(135deg, ${c.color}20, transparent 60%)`,
                      border: `1px solid ${c.color}30`,
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}

                <div
                  className={`relative flex items-center gap-3 sm:gap-4 px-4 sm:px-5 py-3 sm:py-4 rounded-xl sm:rounded-2xl border transition-all duration-300 ${
                    isActive
                      ? "border-transparent bg-white/[0.04]"
                      : "border-transparent bg-transparent hover:bg-white/[0.02]"
                  }`}
                >
                  <div
                    className="w-9 h-9 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl flex items-center justify-center border flex-shrink-0 transition-all duration-300"
                    style={{
                      background: isActive
                        ? `${c.color}15`
                        : "rgba(255,255,255,0.03)",
                      borderColor: isActive
                        ? `${c.color}30`
                        : "rgba(255,255,255,0.06)",
                    }}
                  >
                    <Icon
                      size={16}
                      style={{ color: isActive ? c.color : "#8892a4" }}
                      className="transition-colors duration-300"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p
                      className="font-display font-bold text-xs sm:text-sm transition-colors duration-300 whitespace-nowrap"
                      style={{ color: isActive ? "#f0f4ff" : "#8892a4" }}
                    >
                      {c.label}
                    </p>
                    <p className="font-body text-[9px] sm:text-[10px] text-[#8892a4]/60 uppercase tracking-wider mt-0.5 hidden lg:block">
                      Pillar 0{i + 1}
                    </p>
                  </div>
                  {isActive && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-2 h-2 rounded-full flex-shrink-0 hidden lg:block"
                      style={{ background: c.color }}
                    />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* ── Content Panel ───────────────────────────────────── */}
        <div className="relative">
          {/* Panel background */}
          <div className="absolute inset-0 glass rounded-2xl sm:rounded-3xl border border-white/[0.06] overflow-hidden">
            <div
              className="absolute top-0 left-0 right-0 h-px transition-colors duration-700"
              style={{
                background: `linear-gradient(90deg, transparent, ${cap.color}60, transparent)`,
              }}
            />
            <div
              className="absolute inset-0 opacity-[0.04] pointer-events-none transition-all duration-700"
              style={{
                background: `radial-gradient(ellipse at top left, ${cap.color}50 0%, transparent 50%)`,
              }}
            />
          </div>

          {/* Content */}
          <div className="relative z-10 p-5 sm:p-6 md:p-8 lg:p-10 xl:p-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={cap.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col"
              >
                {/* Title area */}
                <div className="mb-6 sm:mb-8">
                  <div className="flex items-center gap-3 mb-3 sm:mb-4">
                    <span
                      className="px-2.5 py-1 sm:px-3 rounded-full text-[9px] sm:text-[10px] font-body font-semibold tracking-[0.2em] uppercase border"
                      style={{
                        color: cap.color,
                        borderColor: `${cap.color}30`,
                        background: `${cap.color}10`,
                      }}
                    >
                      Pillar 0{capabilities.indexOf(cap) + 1}
                    </span>
                  </div>
                  <h3 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-white leading-tight mb-2">
                    {cap.title}
                  </h3>
                  <p className="font-body text-xs sm:text-sm" style={{ color: cap.color }}>
                    {cap.subtitle}
                  </p>
                </div>

                {/* Description */}
                <p className="font-body text-[#8892a4] leading-relaxed text-sm sm:text-[15px] mb-6 sm:mb-8 max-w-2xl">
                  {cap.description}
                </p>

                {/* Metrics Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
                  {cap.metrics.map((m, i) => {
                    const MIcon = m.icon;
                    return (
                      <motion.div
                        key={m.label}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.5,
                          delay: 0.1 + i * 0.06,
                        }}
                        className="p-3 sm:p-4 rounded-xl border border-white/[0.05] bg-white/[0.02]"
                      >
                        <div className="flex items-center gap-1.5 sm:gap-2 mb-1.5 sm:mb-2">
                          <MIcon
                            size={12}
                            style={{ color: cap.color }}
                            className="opacity-60"
                          />
                          <p className="font-body text-[9px] sm:text-[10px] text-[#8892a4] uppercase tracking-wider leading-tight">
                            {m.label}
                          </p>
                        </div>
                        <p
                          className="font-display text-lg sm:text-xl font-black"
                          style={{ color: cap.color }}
                        >
                          {m.value}
                        </p>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Tech Stack + Business Impact */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                  {/* Tech Stack */}
                  <div>
                    <p className="font-body text-[10px] sm:text-[11px] text-[#8892a4] uppercase tracking-[0.2em] mb-3 sm:mb-4 font-semibold">
                      Tech Stack
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-2 gap-2">
                      {cap.techStack.map((t, i) => (
                        <TechNode
                          key={t.name}
                          name={t.name}
                          role={t.role}
                          color={cap.color}
                          index={i}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Business Impact */}
                  <div>
                    <p className="font-body text-[10px] sm:text-[11px] text-[#8892a4] uppercase tracking-[0.2em] mb-3 sm:mb-4 font-semibold">
                      Business Impact
                    </p>
                    <div className="flex flex-col gap-2.5 sm:gap-3">
                      {cap.impacts.map((imp, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: 0.4,
                            delay: 0.2 + i * 0.06,
                          }}
                          className="flex items-start gap-2.5 sm:gap-3"
                        >
                          <ArrowRight
                            size={13}
                            className="mt-0.5 flex-shrink-0"
                            style={{ color: cap.color }}
                          />
                          <span className="font-body text-xs sm:text-sm text-[#c8d0e0] leading-snug">
                            {imp}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
