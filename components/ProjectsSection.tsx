"use client";

import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ExternalLink, ArrowRight } from "lucide-react";
import MagneticButton from "./MagneticButton";
import { useIsMobile } from "@/hooks/useIsMobile";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: "marine",
    number: "01",
    title: "Marine Tourism Website",
    category: "Web Development",
    description:
      "A luxury web experience for a marine tourism company. Parallax-heavy design with immersive animations, yacht gallery, and booking flow that converts visitors into clients.",
    tags: ["Next.js", "Framer Motion", "Stripe", "Node.js"],
    color: "#00d4ff",
    bgColor: "rgba(0, 212, 255, 0.05)",
    accent: "rgba(0, 212, 255, 0.12)",
    emoji: "⛵",
    metrics: [
      { label: "Load Time", value: "< 1.2s" },
      { label: "Conversion", value: "+38%" },
    ],
  },
  {
    id: "yacht-bot",
    number: "02",
    title: "Yacht Accounting Bot",
    category: "Telegram Bot · AI",
    description:
      "An intelligent Telegram bot for yacht operators. Captains send expense photos and the AI extracts, categorizes, and stores data. Generates Excel reports with a command.",
    tags: ["Python", "GPT Vision", "SQLite", "Telegram API"],
    color: "#a78bfa",
    bgColor: "rgba(167, 139, 250, 0.05)",
    accent: "rgba(167, 139, 250, 0.12)",
    emoji: "🤖",
    metrics: [
      { label: "OCR Accuracy", value: "94%" },
      { label: "Time Saved", value: "8h/week" },
    ],
  },
  {
    id: "erp",
    number: "03",
    title: "Restaurant ERP System",
    category: "Custom ERP · Full-Stack",
    description:
      "A complete enterprise resource planning system for restaurant chains. Real-time inventory, multi-branch POS, staff scheduling, and profit analytics in one unified dashboard.",
    tags: ["Frappe", "ERPNext", "React", "Python", "PostgreSQL"],
    color: "#34d399",
    bgColor: "rgba(52, 211, 153, 0.05)",
    accent: "rgba(52, 211, 153, 0.12)",
    emoji: "🍽️",
    metrics: [
      { label: "Branches", value: "5+" },
      { label: "Cost Reduction", value: "22%" },
    ],
  },
];

function ProjectCard({ project, index }: { project: (typeof projects)[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  // Parallax on hover
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    const img = imgRef.current;
    if (!card || !img) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(img, { x: x * 20, y: y * 20, duration: 0.5, ease: "power2.out" });
    gsap.to(card, {
      rotateY: x * 4,
      rotateX: -y * 4,
      transformPerspective: 1000,
      duration: 0.5,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    const img = imgRef.current;
    if (!card || !img) return;
    gsap.to(img, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1,0.5)" });
    gsap.to(card, { rotateY: 0, rotateX: 0, duration: 0.7, ease: "elastic.out(1,0.5)" });
  };

  return (
    <motion.div
      ref={cardRef}
      data-cursor="project"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, x: 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="flex-shrink-0 w-[340px] md:w-[480px] xl:w-[540px] glass rounded-2xl p-8 flex flex-col gap-6 relative overflow-hidden group"
      style={{
        background: project.bgColor,
        border: `1px solid ${project.accent}`,
        transformStyle: "preserve-3d",
      }}
    >
      {/* Number */}
      <span
        className="font-display text-8xl font-black absolute -top-4 -right-2 opacity-6 select-none"
        style={{ color: project.color, opacity: 0.07 }}
      >
        {project.number}
      </span>

      {/* Emoji visual */}
      <div
        ref={imgRef}
        className="w-full h-44 rounded-xl flex items-center justify-center text-7xl relative overflow-hidden"
        style={{ background: project.accent }}
      >
        {/* Animated grid background */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `linear-gradient(${project.color}22 1px, transparent 1px), linear-gradient(90deg, ${project.color}22 1px, transparent 1px)`,
            backgroundSize: "30px 30px",
          }}
        />
        <span className="relative z-10 text-6xl">{project.emoji}</span>

        {/* Scan line animation */}
        <motion.div
          className="absolute inset-x-0 h-px opacity-40"
          style={{ background: `linear-gradient(90deg, transparent, ${project.color}, transparent)` }}
          animate={{ top: ["0%", "100%"] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* Meta */}
      <div className="flex items-center justify-between">
        <span
          className="text-xs font-body tracking-widest uppercase px-3 py-1 rounded-full border"
          style={{ borderColor: `${project.color}40`, color: project.color, background: `${project.color}10` }}
        >
          {project.category}
        </span>
        <button
          className="w-8 h-8 rounded-full border flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-2 group-hover:translate-x-0"
          style={{ borderColor: `${project.color}60`, color: project.color }}
        >
          <ExternalLink size={12} />
        </button>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-3">
        <h3 className="font-display text-2xl font-bold text-[#f0f4ff] leading-tight">
          {project.title}
        </h3>
        <p className="font-body text-sm text-[#8892a4] leading-relaxed">
          {project.description}
        </p>
      </div>

      {/* Metrics */}
      <div className="flex gap-4">
        {project.metrics.map((m) => (
          <div key={m.label} className="flex flex-col">
            <span className="font-display text-xl font-bold" style={{ color: project.color }}>
              {m.value}
            </span>
            <span className="font-body text-xs text-[#8892a4]">{m.label}</span>
          </div>
        ))}
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span key={tag} className="text-xs font-body text-[#8892a4] px-2 py-0.5 rounded border border-white/8">
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function ProjectsSection() {
  const isMobile = useIsMobile();

  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const titleInView = useInView(titleRef, { once: true });

  // Desktop-only: GSAP horizontal scroll pinning
  useEffect(() => {
    if (isMobile) return;

    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const totalScroll = track.scrollWidth - window.innerWidth + 160;

    const ctx = gsap.context(() => {
      gsap.to(track, {
        x: -totalScroll,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: `+=${totalScroll}`,
          scrub: 1.2,
          pin: true,
          anticipatePin: 1,
        },
      });
    }, section);

    return () => ctx.revert();
  }, [isMobile]);

  // ── Shared header ──────────────────────────────────────────────
  const header = (
    <div ref={titleRef} className="mb-8 md:mb-12 max-w-xl">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={titleInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px w-12 bg-[#00d4ff]" />
          <span className="font-body text-[#00d4ff] text-sm tracking-[0.2em] uppercase">
            Featured Work
          </span>
        </div>
        <motion.h2
          className="font-display font-black gradient-text-silver leading-none"
          style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}
        >
          {["Projects", "That", "Move", "People"].map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={titleInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={i >= 2 ? "text-[#00d4ff] inline-block mr-[0.5em]" : "inline-block mr-[0.5em]"}
            >
              {word}
              {i === 1 && <br />}
            </motion.span>
          ))}
        </motion.h2>
        <p className="font-body text-[#8892a4] text-sm mt-4 flex items-center gap-2">
          <span>{isMobile ? "Swipe to explore" : "Scroll horizontally to explore"}</span>
          <ArrowRight size={14} className="animate-pulse" />
        </p>
      </motion.div>
    </div>
  );

  // ── CTA card (shared) ──────────────────────────────────────────
  const ctaCard = (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      className="flex-shrink-0 w-[260px] glass rounded-2xl p-8 flex flex-col items-center justify-center gap-6 border-dashed border-[#8892a4]/20"
      style={{ background: "rgba(255,255,255,0.01)" }}
    >
      <div className="w-16 h-16 rounded-full border border-[#00d4ff]/30 flex items-center justify-center text-[#00d4ff]">
        <ArrowRight size={20} />
      </div>
      <div className="text-center">
        <p className="font-display font-bold text-[#f0f4ff] text-lg">Have a Project?</p>
        <p className="font-body text-xs text-[#8892a4] mt-2">Let's build it together</p>
      </div>
      <MagneticButton
        href="#contact"
        onClick={(e: React.MouseEvent) => {
          e.preventDefault();
          document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
        }}
        className="btn-primary w-full justify-center"
      >
        <span>Talk to Us</span>
      </MagneticButton>
    </motion.div>
  );

  // ── Mobile layout: native horizontal snap scroll ───────────────
  if (isMobile) {
    return (
      <section id="projects" className="relative bg-[#080808] py-16 px-6">
        {header}
        {/* Native horizontal scroll — no pinning, no scroll hijacking */}
        <div className="flex flex-row overflow-x-auto snap-x snap-mandatory scrollbar-hide gap-5 pb-4 -mx-6 px-6">
          {projects.map((project, i) => (
            <div key={project.id} className="snap-start">
              <ProjectCard project={project} index={i} />
            </div>
          ))}
          <div className="snap-start">{ctaCard}</div>
        </div>
      </section>
    );
  }

  // ── Desktop layout: GSAP pinned horizontal scroll ──────────────
  return (
    <section id="projects" ref={sectionRef} className="relative bg-[#080808]">
      <div className="sticky-section">
        <div className="w-full px-8 md:px-16">
          {header}
          {/* Horizontal Track */}
          <div ref={trackRef} className="h-scroll-track">
            {projects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
            {ctaCard}
          </div>
        </div>
      </div>
    </section>
  );
}
