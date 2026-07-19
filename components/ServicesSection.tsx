"use client";

import { useRef, useEffect } from "react";
import { motion, useMotionValue, useTransform, useSpring, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Zap, Cpu, BarChart3, Globe } from "lucide-react";
import AbsyLogoIcon from "./AbsyLogoIcon";
import { services, Service } from "@/lib/data";
import { useIsMobile } from "@/hooks/useIsMobile";

gsap.registerPlugin(ScrollTrigger);

// ── Components ───────────────────────────────────────────────

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = (require("react")).useState(false);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);
  
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set((mouseX / width) - 0.5);
    y.set((mouseY / height) - 0.5);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        x.set(0);
        y.set(0);
      }}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="relative w-[85vw] md:w-[600px] h-[480px] flex-shrink-0 group cursor-none"
      data-cursor="link"
    >
      <div className="absolute inset-0 glass rounded-[2.5rem] border border-white/5 overflow-hidden transition-all duration-500 group-hover:border-[#00d4ff]/30 group-hover:bg-[#00d4ff]/5">
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ top: "-100%" }}
              animate={{ top: "200%" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              className="absolute left-0 right-0 h-20 bg-gradient-to-b from-transparent via-[#00d4ff]/10 to-transparent pointer-events-none z-10"
            />
          )}
        </AnimatePresence>

        <motion.div 
          animate={hovered ? { opacity: [0.1, 0.2, 0.1] } : { opacity: 0.05 }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 pointer-events-none"
          style={{ background: `radial-gradient(circle at center, ${service.color}15 0%, transparent 70%)` }}
        />

        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute inset-0 opacity-20 brightness-200" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")` }} />
          <svg width="100%" height="100%" className="text-white/10">
            <pattern id={`grid-${service.id}`} width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </pattern>
            <rect width="100%" height="100%" fill={`url(#grid-${service.id})`} />
          </svg>
        </div>

        <div className="relative z-20 p-10 h-full flex flex-col">
          <div className="flex justify-between items-start mb-auto">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10">
                <AbsyLogoIcon size={28} />
              </div>
            </div>
            <div className="flex gap-4">
              {service.icons.map((Icon, i) => (
                <div key={i} className="w-10 h-10 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-white opacity-40">
                  <Icon size={18} />
                </div>
              ))}
            </div>
          </div>

          <div className="mb-10">
            <p className="font-body text-[#00d4ff] text-xs tracking-[0.3em] uppercase mb-3 font-bold">{service.subtitle}</p>
            <h3 className="font-display font-black text-4xl text-white leading-tight mb-6">
              {service.title.split(" ").map((word, i) => (
                <span key={word} className={i === 0 ? "gradient-text-silver block" : "text-[#00d4ff] block"}>{word}</span>
              ))}
            </h3>
            <p className="font-body text-[#8892a4] leading-relaxed max-w-[320px] text-sm">{service.description}</p>
          </div>

          <div className="mt-auto flex items-end justify-between">
            <div className="flex gap-8">
              {service.metrics.map((m) => (
                <div key={m.label}>
                  <p className="font-body text-[10px] text-[#8892a4] uppercase tracking-widest mb-1">{m.label}</p>
                  <p className="font-display text-2xl font-bold text-white">{m.value}</p>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              {service.tags.slice(0, 2).map(tag => (
                <span key={tag} className="px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[10px] text-[#8892a4] font-body">{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function ServicesSection() {
  const isMobile = useIsMobile();

  const containerRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);

  // Desktop-only: GSAP horizontal scroll pinning
  useEffect(() => {
    if (isMobile) return;

    const scroller = scrollerRef.current;
    const container = containerRef.current;
    if (!scroller || !container) return;

    const ctx = gsap.context(() => {
      const totalWidth = scroller.scrollWidth - window.innerWidth;
      gsap.to(scroller, {
        x: -totalWidth,
        ease: "none",
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: () => `+=${scroller.scrollWidth}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    });
    return () => ctx.revert();
  }, [isMobile]);

  // ── Shared section header ──────────────────────────────────────
  const sectionHeader = (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="flex flex-col gap-3"
    >
      <div className="flex items-center gap-3">
        <div className="h-px w-12 bg-[#00d4ff]" />
        <span className="font-body text-[#00d4ff] text-sm tracking-[0.2em] uppercase">Capabilities</span>
      </div>
      <h2 className="font-display font-black text-white leading-tight text-4xl md:text-7xl">
        Our <span className="text-[#00d4ff] block">Services</span>
      </h2>
    </motion.div>
  );

  // ── Mobile layout: stacked cards, no pinning ───────────────────
  if (isMobile) {
    return (
      <section id="services" className="relative bg-[#080808] py-16 px-6">
        {/* Header — inline, not absolutely positioned */}
        <div className="mb-10">{sectionHeader}</div>

        {/* Watermark — clipped, scaled down so it doesn't overflow */}
        <div className="absolute top-0 right-0 overflow-hidden w-full pointer-events-none z-0" aria-hidden>
          <span className="font-display font-black text-white select-none uppercase opacity-5"
            style={{ fontSize: "clamp(4rem, 25vw, 8rem)", whiteSpace: "nowrap", display: "block", textAlign: "right" }}>
            Absy
          </span>
        </div>

        {/* Stacked service cards */}
        <div className="relative z-10 flex flex-col gap-6">
          {services.map((service, i) => (
            <MobileServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>
      </section>
    );
  }

  // ── Desktop layout: GSAP pinned horizontal scroll ──────────────
  return (
    <section id="services" ref={containerRef} className="relative h-screen bg-[#080808] overflow-hidden">
      <div className="absolute top-16 left-10 md:left-24 z-50">
        {sectionHeader}
      </div>

      <div ref={scrollerRef} className="flex items-center h-full px-10 md:px-20 gap-12 pt-20" style={{ width: "fit-content" }}>
        <div className="w-[30vw] flex-shrink-0" />
        {services.map((service, i) => (
          <ServiceCard key={service.id} service={service} index={i} />
        ))}
        <div className="w-[10vw] flex-shrink-0" />
      </div>

      {/* Background watermark — desktop only, safely positioned */}
      <div className="absolute top-0 right-0 p-20 opacity-10 pointer-events-none z-0">
        <span className="font-display text-[15rem] font-black text-white select-none uppercase">Absy</span>
      </div>
    </section>
  );
}

// ── Mobile-specific flat service card ─────────────────────────────
function MobileServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-5%" }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="glass rounded-2xl p-6 flex flex-col gap-5 border border-white/5"
      style={{ background: service.color + "08", borderColor: service.color + "25" }}
    >
      {/* Top row: logo + icons */}
      <div className="flex items-center justify-between">
        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10">
          <AbsyLogoIcon size={22} />
        </div>
        <div className="flex gap-2">
          {service.icons.slice(0, 2).map((Icon, i) => (
            <div key={i} className="w-8 h-8 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-white opacity-40">
              <Icon size={14} />
            </div>
          ))}
        </div>
      </div>

      {/* Text */}
      <div>
        <p className="font-body text-xs tracking-[0.25em] uppercase font-bold mb-2" style={{ color: service.color }}>
          {service.subtitle}
        </p>
        <h3 className="font-display font-black text-2xl text-white leading-tight mb-3">
          {service.title.split(" ").map((word, i) => (
            <span key={word} className={i === 0 ? "gradient-text-silver block" : "block"} style={i !== 0 ? { color: service.color } : {}}>
              {word}
            </span>
          ))}
        </h3>
        <p className="font-body text-sm text-[#8892a4] leading-relaxed">{service.description}</p>
      </div>

      {/* Metrics + tags */}
      <div className="flex items-end justify-between flex-wrap gap-3">
        <div className="flex gap-6">
          {service.metrics.map((m) => (
            <div key={m.label}>
              <p className="font-body text-[10px] text-[#8892a4] uppercase tracking-widest mb-0.5">{m.label}</p>
              <p className="font-display text-xl font-bold text-white">{m.value}</p>
            </div>
          ))}
        </div>
        <div className="flex gap-2 flex-wrap">
          {service.tags.slice(0, 2).map((tag) => (
            <span key={tag} className="px-2 py-0.5 rounded-full border border-white/10 bg-white/5 text-[10px] text-[#8892a4] font-body">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
