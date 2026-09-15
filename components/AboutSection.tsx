"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Code2, Palette, Bot, TrendingUp } from "lucide-react";
import AbsyLogoIcon from "./AbsyLogoIcon";

const values = [
  {
    icon: Code2,
    title: "Clean Code",
    description: "Scalable, maintainable architectures built with modern frameworks and best practices.",
  },
  {
    icon: Palette,
    title: "Design-First",
    description: "Every pixel is intentional. We craft interfaces that are as beautiful as they are functional.",
  },
  {
    icon: Bot,
    title: "AI-Powered",
    description: "We integrate intelligent automation to save you time, reduce errors, and scale operations.",
  },
  {
    icon: TrendingUp,
    title: "Results-Driven",
    description: "We measure success by your growth — conversions, efficiency, and user satisfaction.",
  },
];

const stats = [
  { value: "20+", label: "Projects Delivered" },
  { value: "3+", label: "Years of Experience" },
  { value: "100%", label: "Client Satisfaction" },
  { value: "5+", label: "Industries Served" },
];

export default function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(0,212,255,0.04) 0%, transparent 60%)",
        }}
      />

      <div ref={ref} className="relative max-w-[1400px] mx-auto px-5 sm:px-6 md:px-12 lg:px-20 py-24 sm:py-32 md:py-40">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-5 mb-16"
        >
          <div className="flex items-center gap-3">
            <div className="h-px w-12 bg-[#00d4ff]" />
            <span className="font-body text-[#00d4ff] text-sm tracking-[0.2em] uppercase">
              About Us
            </span>
          </div>
          <h2 className="font-display font-black text-white leading-tight text-3xl sm:text-5xl md:text-7xl">
            Who <span className="text-[#00d4ff]">We Are</span>
          </h2>
        </motion.div>

        {/* Main content */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-16 lg:gap-20 items-start">
          {/* Left: Story */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 rounded-2xl bg-[#00d4ff]/10 border border-[#00d4ff]/20 flex items-center justify-center">
                <AbsyLogoIcon size={36} />
              </div>
              <div>
                <p className="font-display font-bold text-xl text-white">
                  Absy<span className="text-[#00d4ff]">Code</span>
                </p>
                <p className="font-body text-xs text-[#8892a4] tracking-wider uppercase">
                  Software Agency
                </p>
              </div>
            </div>

            <p className="font-body text-[#c8d0e0] text-lg leading-relaxed mb-6">
              AbsyCode is a boutique software agency specializing in
              high-performance web solutions, custom ERP systems, and
              AI-powered automation — built for businesses that demand
              excellence.
            </p>
            <p className="font-body text-[#8892a4] leading-relaxed mb-8">
              We combine engineering precision with premium design to
              deliver digital products that don&apos;t just work — they
              impress. From luxury booking platforms to intelligent
              accounting bots, every project is crafted with the same
              obsessive attention to detail.
            </p>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
                  className="p-4 rounded-xl border border-white/5 bg-white/[0.02]"
                >
                  <p className="font-display text-3xl font-bold text-[#00d4ff] mb-1">
                    {stat.value}
                  </p>
                  <p className="font-body text-xs text-[#8892a4] tracking-wider uppercase">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Values */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col gap-6"
          >
            <p className="font-body text-xs text-[#8892a4] tracking-widest uppercase mb-2">
              Our Principles
            </p>

            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
                className="group p-6 rounded-xl border border-white/5 bg-white/[0.02] hover:border-[#00d4ff]/20 hover:bg-[#00d4ff]/[0.03] transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#00d4ff]/10 border border-[#00d4ff]/20 flex items-center justify-center flex-shrink-0 group-hover:bg-[#00d4ff]/15 transition-colors duration-300">
                    <v.icon size={18} className="text-[#00d4ff]" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-white text-lg mb-1">
                      {v.title}
                    </h3>
                    <p className="font-body text-sm text-[#8892a4] leading-relaxed">
                      {v.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
