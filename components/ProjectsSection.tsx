"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Anchor,
  Bot,
  UtensilsCrossed,
  Target,
} from "lucide-react";
import MagneticButton from "./MagneticButton";

/* ── Project Data ────────────────────────────────────────────── */

const projects = [
  {
    id: "marine",
    title: "Marine & Tourism Solutions",
    tagline: "Luxury Booking Experiences",
    target: "Tour Companies · Marinas · Yacht Charters",
    color: "#00d4ff",
    icon: Anchor,
    description:
      "Immersive, high-converting web platforms for marine tourism operators — featuring dynamic booking engines, parallax-rich yacht galleries, and Stripe-integrated checkout flows that turn browsers into confirmed bookings.",
    features: [
      "Dynamic parallax scrolling & immersive galleries",
      "Real-time booking engine with availability sync",
      "Stripe-powered secure payment checkout",
      "Admin dashboard for reservations & reporting",
    ],
    metrics: [
      { label: "Page Load", value: "< 1.2s" },
      { label: "Conversion Lift", value: "+38%" },
      { label: "Bounce Rate", value: "-24%" },
    ],
    tags: ["Next.js", "Framer Motion", "Stripe", "Node.js"],
    impact:
      "A luxury marine tourism company saw a 38% increase in direct bookings within the first quarter after launch — replacing their old static site with an immersive, conversion-optimized experience.",
  },
  {
    id: "yacht-bot",
    title: "Yacht Accounting & AI Bots",
    tagline: "Automated Vessel Expense Tracking",
    target: "Vessel Operators · Marina Managers",
    color: "#a78bfa",
    icon: Bot,
    description:
      "Intelligent Telegram bots that handle real accounting work for yacht operators — captains snap a receipt photo, the AI extracts and categorizes every line item, and one command generates a clean Excel report for the accounting team.",
    features: [
      "GPT Vision receipt scanning & OCR extraction",
      "Instant expense categorization engine",
      "One-command Excel/PDF report generation",
      "Multi-captain team support with role access",
    ],
    metrics: [
      { label: "OCR Accuracy", value: "94%+" },
      { label: "Time Saved", value: "8h/week" },
      { label: "Error Rate", value: "< 2%" },
    ],
    tags: ["Python", "GPT Vision", "SQLite", "Telegram API"],
    impact:
      "A fleet operator running 12+ vessels eliminated manual data entry entirely — captains now snap receipts in seconds, and the accounting team receives categorized reports automatically every week.",
  },
  {
    id: "erp",
    title: "Restaurant ERP & QR Menu Systems",
    tagline: "Full-Stack Hospitality Platform",
    target: "Restaurants · Cafes · Multi-Branch Chains",
    color: "#34d399",
    icon: UtensilsCrossed,
    description:
      "Complete enterprise resource planning for restaurant chains — from real-time QR code digital menus at every table to multi-branch POS sync, inventory tracking, staff scheduling, and profit analytics in one unified dashboard.",
    features: [
      "Real-time QR code menus with live price sync",
      "Multi-branch POS & inventory synchronization",
      "Automated staff scheduling & shift management",
      "Profit analytics, forecasting & cost control",
    ],
    metrics: [
      { label: "Branches", value: "5+" },
      { label: "Cost Reduction", value: "-22%" },
      { label: "ROI Timeline", value: "6 months" },
    ],
    tags: ["Frappe", "ERPNext", "React", "Python", "PostgreSQL"],
    impact:
      "A restaurant chain with 5+ branches reduced food waste by 22% and unified all branch operations under a single dashboard — from QR menus at every table to centralized inventory and financial reporting.",
  },
];

/* ── Project Row ─────────────────────────────────────────────── */

function ProjectRow({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const isReversed = index % 2 === 1;
  const Icon = project.icon;

  return (
    <div ref={ref} className="relative">
      {/* Connecting line */}
      {index > 0 && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-12 sm:h-16 bg-gradient-to-b from-white/[0.06] to-transparent -mt-12 sm:-mt-16" />
      )}

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-start"
        style={isReversed ? { direction: "rtl" } : undefined}
      >
        {/* ── Visual Panel ──────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, x: isReversed ? 40 : -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative group"
          style={{ direction: "ltr" }}
        >
          {/* Glow */}
          <div
            className="absolute -inset-2 sm:-inset-4 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-2xl pointer-events-none"
            style={{ background: `${project.color}10` }}
          />

          <div className="relative glass rounded-2xl sm:rounded-3xl border border-white/[0.06] overflow-hidden transition-all duration-500 group-hover:border-white/[0.12]">
            {/* Top accent */}
            <div
              className="absolute top-0 left-0 right-0 h-px"
              style={{
                background: `linear-gradient(90deg, transparent, ${project.color}50, transparent)`,
              }}
            />

            {/* Hero visual area */}
            <div
              className="relative h-56 sm:h-64 md:h-72 flex items-center justify-center overflow-hidden"
              style={{ background: `${project.color}08` }}
            >
              {/* Grid pattern */}
              <div
                className="absolute inset-0 opacity-[0.15]"
                style={{
                  backgroundImage: `linear-gradient(${project.color}18 1px, transparent 1px), linear-gradient(90deg, ${project.color}18 1px, transparent 1px)`,
                  backgroundSize: "40px 40px",
                }}
              />

              {/* Scan line */}
              <motion.div
                className="absolute inset-x-0 h-px opacity-30"
                style={{
                  background: `linear-gradient(90deg, transparent, ${project.color}, transparent)`,
                }}
                animate={{ top: ["-5%", "105%"] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              />

              {/* Center icon */}
              <div className="relative z-10 flex flex-col items-center gap-4">
                <div
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center border transition-transform duration-500 group-hover:scale-110"
                  style={{
                    background: `${project.color}12`,
                    borderColor: `${project.color}25`,
                  }}
                >
                  <Icon
                    size={32}
                    style={{ color: project.color }}
                    className="sm:w-8 sm:h-8 w-6 h-6"
                  />
                </div>
                <span
                  className="font-display text-6xl sm:text-7xl md:text-8xl font-black select-none absolute opacity-[0.04]"
                  style={{ color: project.color }}
                >
                  0{index + 1}
                </span>
              </div>

              {/* Orbs */}
              <div
                className="absolute top-1/4 left-1/4 w-32 h-32 sm:w-48 sm:h-48 rounded-full blur-[60px]"
                style={{ background: `${project.color}/08` }}
              />
              <div
                className="absolute bottom-1/4 right-1/4 w-24 h-24 sm:w-32 sm:h-32 rounded-full blur-[50px]"
                style={{ background: `${project.color}/06` }}
              />
            </div>

            {/* Metrics bar */}
            <div className="flex border-t border-white/[0.05] divide-x divide-white/[0.05]">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="flex-1 py-4 sm:py-5 px-3 sm:px-4 text-center"
                >
                  <p
                    className="font-display text-lg sm:text-xl font-black"
                    style={{ color: project.color }}
                  >
                    {m.value}
                  </p>
                  <p className="font-body text-[9px] sm:text-[10px] text-[#8892a4] uppercase tracking-wider mt-1">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ── Content Panel ─────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, x: isReversed ? -40 : 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-5 sm:gap-6"
          style={{ direction: "ltr" }}
        >
          {/* Target audience */}
          <div className="flex items-center gap-2">
            <Target
              size={13}
              style={{ color: project.color }}
              className="flex-shrink-0"
            />
            <span
              className="font-body text-[10px] sm:text-[11px] tracking-[0.2em] uppercase font-semibold"
              style={{ color: project.color }}
            >
              {project.target}
            </span>
          </div>

          {/* Title */}
          <div>
            <h3
              className="font-display font-black leading-tight text-2xl sm:text-3xl md:text-4xl text-white mb-1"
            >
              {project.title}
            </h3>
            <p
              className="font-body text-xs sm:text-sm tracking-wider uppercase"
              style={{ color: project.color }}
            >
              {project.tagline}
            </p>
          </div>

          {/* Description */}
          <p className="font-body text-sm sm:text-[15px] text-[#8892a4] leading-relaxed">
            {project.description}
          </p>

          {/* Features */}
          <div className="flex flex-col gap-2.5">
            {project.features.map((f, i) => (
              <div key={i} className="flex items-start gap-2.5">
                <CheckCircle2
                  size={14}
                  className="mt-0.5 flex-shrink-0"
                  style={{ color: project.color }}
                />
                <span className="font-body text-xs sm:text-sm text-[#c8d0e0] leading-snug">
                  {f}
                </span>
              </div>
            ))}
          </div>

          {/* Impact quote */}
          <div
            className="p-4 sm:p-5 rounded-xl border-l-2 bg-white/[0.02]"
            style={{ borderColor: project.color }}
          >
            <p className="font-body text-xs sm:text-sm text-[#8892a4] leading-relaxed italic">
              &ldquo;{project.impact}&rdquo;
            </p>
          </div>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg text-[10px] sm:text-xs font-body border"
                style={{
                  borderColor: `${project.color}18`,
                  color: `${project.color}bb`,
                  background: `${project.color}06`,
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

/* ── Section ─────────────────────────────────────────────────── */

export default function ProjectsSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-100px" });
  const ctaRef = useRef<HTMLDivElement>(null);
  const ctaInView = useInView(ctaRef, { once: true, margin: "-60px" });

  return (
    <section id="projects" className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 50% 25% at 50% 15%, rgba(0,212,255,0.03) 0%, transparent 60%)",
          }}
        />
      </div>

      <div className="relative max-w-[1400px] mx-auto px-5 sm:px-6 md:px-12 lg:px-20 py-24 sm:py-32 md:py-40">
        {/* ── Header ──────────────────────────────────────────── */}
        <div ref={headerRef} className="mb-14 sm:mb-20 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-4"
          >
            <div className="flex items-center gap-3">
              <div className="h-px w-12 bg-[#00d4ff]" />
              <span className="font-body text-[#00d4ff] text-sm tracking-[0.2em] uppercase">
                Featured Work
              </span>
            </div>
            <h2 className="font-display font-black text-white leading-[0.95] text-4xl md:text-6xl lg:text-7xl">
              Projects That Move
              <br />
              <span className="text-[#00d4ff]">People & Businesses</span>
            </h2>
            <p className="font-body text-[#8892a4] text-sm sm:text-base md:text-lg mt-4 max-w-2xl leading-relaxed">
              Real solutions deployed in production — tailored for tourism,
              maritime operators, hospitality, and automated workflows.
            </p>
          </motion.div>
        </div>

        {/* ── Projects ────────────────────────────────────────── */}
        <div className="flex flex-col gap-20 sm:gap-24 md:gap-32 lg:gap-40">
          {projects.map((project, i) => (
            <ProjectRow key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* ── CTA Card ────────────────────────────────────────── */}
        <div ref={ctaRef} className="mt-20 sm:mt-24 md:mt-32 lg:mt-40 mb-4">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={ctaInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative glass rounded-2xl sm:rounded-3xl border border-white/[0.06] overflow-hidden"
          >
            {/* Top accent */}
            <div
              className="absolute top-0 left-0 right-0 h-px"
              style={{
                background:
                  "linear-gradient(90deg, transparent, #00d4ff60, transparent)",
              }}
            />

            <div className="relative z-10 flex flex-col items-center text-center px-6 sm:px-8 md:px-12 py-12 sm:py-16 md:py-20">
              {/* Icon */}
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#00d4ff]/10 border border-[#00d4ff]/20 flex items-center justify-center mb-6 sm:mb-8">
                <ArrowRight size={24} className="text-[#00d4ff]" />
              </div>

              <h3 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-white leading-tight mb-3 sm:mb-4">
                Have a Project?
              </h3>
              <p className="font-body text-[#8892a4] text-sm sm:text-base max-w-md mb-8 sm:mb-10 leading-relaxed">
                Let&apos;s engineer something exceptional together. From concept
                to deployment — we handle the full stack.
              </p>

              <MagneticButton
                href="#contact"
                onClick={(e: React.MouseEvent) => {
                  e.preventDefault();
                  document
                    .querySelector("#contact")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="btn-primary"
              >
                <span className="flex items-center gap-2">
                  Start a Conversation
                  <ArrowUpRight size={16} className="relative z-10" />
                </span>
              </MagneticButton>
            </div>

            {/* Background glow */}
            <div
              className="absolute inset-0 opacity-[0.04] pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at center bottom, #00d4ff40 0%, transparent 60%)",
              }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
