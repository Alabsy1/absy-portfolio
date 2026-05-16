"use client";

/**
 * LogoLoader.tsx
 *
 * Cinematic Intro Sequence (Optimized):
 * - Phase 1: Logo scale-in (Framer Motion)
 * - Phase 2: Electric blue pulse (GSAP)
 * - Phase 3: Split-curtain exit (GSAP)
 *
 * Fixed: Uses a completion guard to ensure onComplete is only triggered once.
 * Optimized: Uses useLayoutEffect for GSAP initialization to prevent flash.
 */

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import AbsyLogoIcon from "./AbsyLogoIcon";

interface LogoLoaderProps {
  onComplete: () => void;
}

type Phase = "enter" | "pulse" | "exit" | "done";

export default function LogoLoader({ onComplete }: LogoLoaderProps) {
  const [phase, setPhase] = useState<Phase>("enter");
  const hasCompleted = useRef(false);
  
  const glowRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const botRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const glowTlRef = useRef<gsap.core.Timeline | null>(null);

  // ── Phase Sequencer ──────────────────────────────────────────
  useEffect(() => {
    // 1. Entrance Duration
    const t1 = setTimeout(() => setPhase("pulse"), 1000);
    
    // 2. Pulse Duration
    const t2 = setTimeout(() => setPhase("exit"), 2500);
    
    // 3. Exit Animation + Cleanup
    const t3 = setTimeout(() => {
      if (!hasCompleted.current) {
        hasCompleted.current = true;
        setPhase("done");
        onComplete();
      }
    }, 3500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete]);

  // ── GSAP Pulse Animation ─────────────────────────────────────
  useLayoutEffect(() => {
    if (phase !== "pulse" || !glowRef.current) return;
    
    const tl = gsap.timeline({ repeat: -1, yoyo: true });
    tl.to(glowRef.current, {
      opacity: 0.8,
      scale: 1.25,
      duration: 0.8,
      ease: "power2.inOut",
    });
    
    glowTlRef.current = tl;
    return () => {
      tl.kill();
    };
  }, [phase]);

  // ── GSAP Curtain Exit ────────────────────────────────────────
  useLayoutEffect(() => {
    if (phase !== "exit") return;

    // Stop and fade out glow
    glowTlRef.current?.kill();
    if (glowRef.current) {
      gsap.to(glowRef.current, { opacity: 0, scale: 1, duration: 0.4 });
    }

    const tl = gsap.timeline();
    if (topRef.current && botRef.current) {
      tl.to([topRef.current, botRef.current], {
        scaleY: 0,
        duration: 1,
        ease: "power4.inOut",
        stagger: 0.05,
      });
    }

    if (overlayRef.current) {
      tl.to(overlayRef.current, { 
        opacity: 0, 
        duration: 0.5, 
        ease: "none" 
      }, "-=0.3");
    }
  }, [phase]);

  // If the animation cycle is done, remove from DOM
  if (phase === "done") return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#080808]"
      style={{ pointerEvents: "none" }}
    >
      {/* Split Curtain Panels */}
      <div
        ref={topRef}
        className="absolute inset-x-0 top-0 h-1/2 bg-[#080808] origin-top z-0"
      />
      <div
        ref={botRef}
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#080808] origin-bottom z-0"
      />

      {/* Center Logo Content */}
      <div className="relative z-10 flex flex-col items-center">
        
        {/* Pulsating Background Glow */}
        <div
          ref={glowRef}
          className="absolute pointer-events-none"
          style={{
            width: "300px",
            height: "300px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(0,212,255,0.4) 0%, rgba(0,212,255,0.1) 50%, transparent 70%)",
            opacity: 0.2,
            filter: "blur(20px)",
            zIndex: -1
          }}
        />

        {/* The Magnetic Logo Icon */}
        <motion.div
          layoutId="absy-logo-icon"
          initial={{ scale: 0.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            duration: 1.1,
            ease: [0.34, 1.56, 0.64, 1], // Elastic overshoot
          } as any}
        >
          <AbsyLogoIcon size={140} />
        </motion.div>

        {/* Brand Text Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: phase === "enter" ? 0 : 1, y: phase === "enter" ? 20 : 0 }}
          transition={{ duration: 0.7, delay: 0.2 } as any}
          className="mt-6 flex items-center"
        >
          <h1 className="font-display font-black text-4xl md:text-5xl tracking-tight">
            <span className="text-white">Absy</span>
            <span className="text-[#00d4ff] text-glow-blue">Code</span>
          </h1>
        </motion.div>

        {/* Visual Progress Accent */}
        <div className="mt-10 w-48 h-px bg-white/10 relative overflow-hidden rounded-full">
          <motion.div
            className="absolute inset-0 bg-[#00d4ff]"
            initial={{ x: "-100%" }}
            animate={{ x: phase === "exit" ? "0%" : "-30%" }}
            transition={{ duration: 1.2, ease: "easeInOut" } as any}
          />
        </div>
      </div>

      {/* Cinematic Scanning Line */}
      <motion.div
        className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-[#00d4ff]/30 to-transparent z-20"
        animate={{ top: ["0%", "100%"] }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" } as any}
      />
    </div>
  );
}
