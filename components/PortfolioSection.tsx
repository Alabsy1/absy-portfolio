"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

/* ── Browser Frame ───────────────────────────────────────────── */

function BrowserMockup({
  imageSrc,
  imageAlt,
  url,
  color,
}: {
  imageSrc: string;
  imageAlt: string;
  url: string;
  color: string;
}) {
  return (
    <div className="relative w-full rounded-2xl overflow-hidden border border-white/[0.08] shadow-2xl shadow-black/40">
      {/* Browser chrome */}
      <div className="flex items-center gap-3 px-5 py-3.5 bg-[#111113] border-b border-white/[0.06]">
        <div className="flex gap-2">
          <span className="w-3 h-3 rounded-full bg-[#ff5f57]/80" />
          <span className="w-3 h-3 rounded-full bg-[#febc2e]/80" />
          <span className="w-3 h-3 rounded-full bg-[#28c840]/80" />
        </div>
        <div className="flex-1 flex justify-center">
          <div
            className="flex items-center gap-2 px-4 py-1.5 rounded-lg text-[11px] font-body tracking-wide w-full max-w-md"
            style={{ background: `${color}10`, color: `${color}99` }}
          >
            <span className="opacity-40">🔒</span>
            {url}
          </div>
        </div>
      </div>

      {/* Screenshot */}
      <div className="relative w-full aspect-[16/9] bg-[#0a0a0a]">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          className="object-cover object-top"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
      </div>
    </div>
  );
}

/* ── Project Data ────────────────────────────────────────────── */

const portfolioProjects = [
  {
    id: "mannai",
    title: "Mannai Tours",
    category: "Tourism & Booking Platform",
    description:
      "A fully functional multi-language tour and booking management platform — handling secure checkout, dynamic destinations, and a complete reservation engine for one of Egypt's established travel operators.",
    url: "https://mannaitours.com/en",
    image: "/projects/mannaitours.jpg",
    tags: ["Next.js", "Multi-language", "Booking Engine", "Tailwind CSS"],
    color: "#00d4ff",
    year: "2025",
  },
  {
    id: "wavora",
    title: "Wavora",
    category: "Travel & Experience App",
    description:
      "A modern, high-performance web application curating trips, stays, hidden spots, and local eats across the Red Sea — functioning as a personalized travel companion with real-time local recommendations.",
    url: "https://wavora-psi.vercel.app/",
    image: "/projects/wavora.jpg",
    tags: ["Next.js", "Vercel", "High-Performance", "UI/UX Design"],
    color: "#34d399",
    year: "2025",
  },
  {
    id: "anubis",
    title: "Anubis Kite",
    category: "Watersports & Kitesurfing",
    description:
      "A dynamic watersports platform for Anubis Kite — featuring kite safari bookings, structured course management, weather integration, and a visually immersive Red Sea experience that converts visitors into riders.",
    url: "https://www.anubiskite.com/",
    image: "/projects/anubis.jpg",
    tags: ["React", "Framer Motion", "Booking System", "Responsive"],
    color: "#f59e0b",
    year: "2025",
  },
  {
    id: "absy3d",
    title: "Absy 3D Portfolio",
    category: "Interactive 3D Experience",
    description:
      "An immersive 3D interactive web interface showcasing creative development — blending WebGL, real-time 3D rendering, and cinematic transitions into a single boundary-pushing portfolio piece.",
    url: "https://absy-3d-portfolio.vercel.app/",
    image: "/projects/3d.jpg",
    tags: ["Three.js", "WebGL", "GSAP", "Creative Dev"],
    color: "#a78bfa",
    year: "2024",
  },
];

/* ── Project Row ─────────────────────────────────────────────── */

function ProjectRow({
  project,
  index,
}: {
  project: (typeof portfolioProjects)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const isReversed = index % 2 === 1;

  return (
    <div ref={ref} className="relative">
      {/* Connecting line */}
      {index > 0 && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-white/[0.06] to-transparent -mt-16" />
      )}

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center"
        style={isReversed ? { direction: "rtl" } : undefined}
      >
        {/* Mockup */}
        <motion.div
          initial={{ opacity: 0, x: isReversed ? 40 : -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative group"
          style={{ direction: "ltr" }}
        >
          {/* Glow behind mockup */}
          <div
            className="absolute -inset-4 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl pointer-events-none"
            style={{ background: `${project.color}12` }}
          />
          <div className="relative transform transition-transform duration-500 group-hover:scale-[1.01]">
            <BrowserMockup
              imageSrc={project.image}
              imageAlt={`${project.title} screenshot`}
              url={project.url.replace("https://", "")}
              color={project.color}
            />
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: isReversed ? -40 : 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-6"
          style={{ direction: "ltr" }}
        >
          {/* Category + Year */}
          <div className="flex items-center gap-3">
            <span
              className="px-3 py-1 rounded-full text-[11px] font-body font-medium tracking-wider uppercase border"
              style={{
                color: project.color,
                borderColor: `${project.color}30`,
                background: `${project.color}10`,
              }}
            >
              {project.category}
            </span>
            <span className="font-body text-xs text-[#8892a4]">{project.year}</span>
          </div>

          {/* Title */}
          <h3
            className="font-display font-black leading-none"
            style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
          >
            <span className="gradient-text-silver">{project.title}</span>
          </h3>

          {/* Description */}
          <p className="font-body text-[#8892a4] leading-relaxed text-base max-w-lg">
            {project.description}
          </p>

          {/* Tech stack */}
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1.5 rounded-lg text-xs font-body border"
                style={{
                  color: `${project.color}cc`,
                  borderColor: `${project.color}20`,
                  background: `${project.color}08`,
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* CTA */}
          <div className="pt-2">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn inline-flex items-center gap-3 font-body font-semibold text-sm tracking-wider uppercase transition-all duration-300"
              style={{ color: project.color }}
              data-cursor="link"
            >
              <span className="relative">
                View Live Site
                <span
                  className="absolute bottom-0 left-0 h-px w-0 group-hover/btn:w-full transition-all duration-400"
                  style={{ background: project.color }}
                />
              </span>
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1"
              />
            </a>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

/* ── Section ─────────────────────────────────────────────────── */

export default function PortfolioSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-100px" });

  return (
    <section className="relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 30% at 50% 20%, rgba(0,212,255,0.03) 0%, transparent 60%)",
        }}
      />

      <div className="relative max-w-[1400px] mx-auto px-5 sm:px-6 md:px-12 lg:px-20 py-24 sm:py-32 md:py-40">
        {/* Header */}
        <div ref={headerRef} className="mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-4"
          >
            <div className="flex items-center gap-3">
              <div className="h-px w-12 bg-[#00d4ff]" />
              <span className="font-body text-[#00d4ff] text-sm tracking-[0.2em] uppercase">
                Selected Work
              </span>
            </div>
            <h2 className="font-display font-black text-white leading-[0.95] text-3xl sm:text-5xl md:text-7xl lg:text-8xl">
              Projects We&apos;ve
              <br />
              <span className="text-[#00d4ff]">Shipped</span>
            </h2>
            <p className="font-body text-[#8892a4] text-base md:text-lg mt-4 max-w-xl leading-relaxed">
              Real clients. Live products. Every project here is in production,
              serving real users at scale.
            </p>
          </motion.div>
        </div>

        {/* Projects */}
        <div className="flex flex-col gap-24 md:gap-32 lg:gap-40">
          {portfolioProjects.map((project, i) => (
            <ProjectRow key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
