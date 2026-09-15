"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ArrowDown, ChevronRight } from "lucide-react";
import AbsyLogoIcon from "./AbsyLogoIcon";
import MagneticButton from "./MagneticButton";

const TAGLINE = "Engineering Scalable Web Solutions & Intelligent Systems.";

const charContainer = {
  hidden: { opacity: 0 },
  show: (loaderDone: boolean) => ({
    opacity: 1,
    transition: {
      staggerChildren: 0.018,
      delayChildren: loaderDone ? 0.3 : 0.5, 
    },
  }),
};

const charVariant = {
  hidden: { opacity: 0, y: 32, rotateX: 45 },
  show: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

const headlineContainer = {
  hidden: { opacity: 0 },
  show: (loaderDone: boolean) => ({
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
      delayChildren: loaderDone ? 0 : 0.2,
    },
  }),
};

const headlineChar = {
  hidden: { opacity: 0, y: 60, skewY: 4 },
  show: {
    opacity: 1,
    y: 0,
    skewY: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

function SplitChars({ text, className, charClassName }: { text: string; className?: string; charClassName?: string }) {
  return (
    <span className={className}>
      {text.split("").map((char, i) => (
        <motion.span key={i} variants={headlineChar as any} className={`inline-block ${charClassName ?? ""}`}>
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
}

interface HeroSectionProps {
  isLoaderDone: boolean;
}

export default function HeroSection({ isLoaderDone }: HeroSectionProps) {
  const magneticRef = useRef<HTMLDivElement>(null);
  const bgOrb1 = useRef<HTMLDivElement>(null);
  const bgOrb2 = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isLoaderDone) return;
    const el = magneticRef.current;
    if (!el) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const radius = 260;
      if (dist < radius) {
        const str = (1 - dist / radius) * 0.45;
        gsap.to(el, { x: dx * str, y: dy * str, duration: 0.4, ease: "power2.out" });
      } else {
        gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1,0.4)" });
      }
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [isLoaderDone]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      if (bgOrb1.current) gsap.to(bgOrb1.current, { x: x * 60, y: y * 60, duration: 1.5, ease: "power2.out" });
      if (bgOrb2.current) gsap.to(bgOrb2.current, { x: x * -40, y: y * -40, duration: 1.5, ease: "power2.out" });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  const chars = TAGLINE.split(" ");

  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden grid-lines pt-20 md:pt-24">
      <div ref={bgOrb1} className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(0,212,255,0.08) 0%, transparent 70%)", filter: "blur(60px)" }} />
      <div ref={bgOrb2} className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(0,145,181,0.06) 0%, transparent 70%)", filter: "blur(80px)" }} />

      <motion.div className="absolute left-0 right-0 h-px pointer-events-none" style={{ background: "linear-gradient(90deg, transparent, rgba(0,212,255,0.18), transparent)" }} animate={{ y: ["-50vh", "150vh"] }} transition={{ duration: 7, repeat: Infinity, ease: "linear", repeatDelay: 4 } as any} />

      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto w-full">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isLoaderDone ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: 0.1 } as any} className="inline-flex items-center gap-2 mb-10 px-4 py-2 rounded-full border border-[#00d4ff]/20 bg-[#00d4ff]/5 text-[#00d4ff] text-sm font-body tracking-widest uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00d4ff] animate-pulse" />
          Software Agency · Est. 2024
        </motion.div>

        <div ref={magneticRef} className="magnetic-wrap mb-10 md:mb-8">
          <motion.div className="flex items-center justify-center gap-4 md:gap-6" variants={headlineContainer as any} initial="hidden" animate={isLoaderDone ? "show" : "hidden"} custom={isLoaderDone}>
            <motion.div layoutId="absy-logo-icon" className="flex-shrink-0" transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] } as any}>
              <AbsyLogoIcon size={40} className="drop-shadow-[0_0_20px_rgba(0,212,255,0.6)] md:hidden" />
              <AbsyLogoIcon size={56} className="drop-shadow-[0_0_20px_rgba(0,212,255,0.6)] hidden md:block" />
            </motion.div>

            <h1 className="font-display font-black leading-[1.05] md:leading-none tracking-tighter text-5xl sm:text-6xl md:text-[clamp(3.2rem,10vw,9rem)]">
              <SplitChars text="Absy" className="gradient-text-silver" />
              <SplitChars text="Code" className="text-[#00d4ff]" />
            </h1>
          </motion.div>
        </div>

        <motion.p variants={charContainer as any} initial="hidden" animate={isLoaderDone ? "show" : "hidden"} custom={isLoaderDone} className="font-body text-[#8892a4] font-light mx-auto mb-14 leading-relaxed" style={{ fontSize: "clamp(0.95rem, 2.2vw, 1.4rem)", maxWidth: "680px", perspective: "800px" }}>
          {chars.map((word, i) => (
            <motion.span key={i} variants={charVariant as any} style={{ display: "inline-block", marginRight: "0.3em" }}>
              {word}
            </motion.span>
          ))}
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={isLoaderDone ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 1.1 } as any} className="flex flex-col sm:flex-row gap-4 items-center justify-center">
          <MagneticButton href="#projects" onClick={(e: React.MouseEvent) => { e.preventDefault(); document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" }); }} className="btn-primary">
            <span>View Our Work</span>
            <ChevronRight size={16} className="relative z-10" />
          </MagneticButton>
          <MagneticButton href="#contact" onClick={(e: React.MouseEvent) => { e.preventDefault(); document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }); }} className="font-body text-sm text-[#8892a4] hover:text-[#c8d0e0] transition-colors animated-underline tracking-widest uppercase">
            <span>Start a Project</span>
          </MagneticButton>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={isLoaderDone ? { opacity: 1 } : {}} transition={{ duration: 1, delay: 1.5 } as any} className="mt-20 grid grid-cols-3 gap-8 max-w-lg mx-auto">
          {[
            { val: "20+", label: "Projects Built" },
            { val: "100%", label: "Client Satisfaction" },
            { val: "3+", label: "Years Experience" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display text-2xl font-bold text-[#00d4ff]">{s.val}</p>
              <p className="font-body text-xs text-[#8892a4] mt-1 tracking-wide">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={isLoaderDone ? { opacity: 1 } : {}} transition={{ delay: 2 } as any} className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#8892a4]">
        <span className="font-body text-xs tracking-[0.2em] uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity } as any}>
          <ArrowDown size={14} />
        </motion.div>
      </motion.div>
    </section>
  );
}
