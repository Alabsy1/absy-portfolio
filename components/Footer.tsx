"use client";

import { motion } from "framer-motion";

const links = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const socials = [
  { label: "Telegram", href: "https://t.me/AbsyCodebot" },
  { label: "GitHub", href: "https://github.com/Alabsy1" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-[#080808]">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-14">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 border border-[#00d4ff]/50 rounded-lg flex items-center justify-center bg-[#00d4ff]/5">
                <span className="text-[#00d4ff] text-sm font-bold font-display">A</span>
              </div>
              <span className="font-display font-bold text-lg text-white tracking-tight">
                Absy<span className="text-[#00d4ff]">Code</span>
              </span>
            </div>
            <p className="font-body text-sm text-[#8892a4] leading-relaxed max-w-xs">
              Engineering Scalable Web Solutions & Intelligent Systems. Your
              vision, our execution.
            </p>
          </div>

          {/* Nav */}
          <div>
            <p className="font-body text-xs text-[#8892a4] tracking-widest uppercase mb-5">Navigation</p>
            <div className="flex flex-col gap-3">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector(l.href)?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="font-body text-sm text-[#8892a4] hover:text-[#c8d0e0] transition-colors duration-300 w-fit animated-underline"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div>
            <p className="font-body text-xs text-[#8892a4] tracking-widest uppercase mb-5">Connect</p>
            <div className="flex flex-col gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-sm text-[#8892a4] hover:text-[#00d4ff] transition-colors duration-300 w-fit animated-underline"
                >
                  {s.label}
                </a>
              ))}
              <a
                href="mailto:abdelrhmanalabsy@gmail.com" 
                className="font-body text-sm text-[#8892a4] hover:text-[#00d4ff] transition-colors duration-300 w-fit animated-underline"
              >
                abdelrhmanalabsy@gmail.com
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="divider mb-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-[#8892a4]">
            © {new Date().getFullYear()} AbsyCode. All rights reserved.
          </p>
          <motion.p
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="font-body text-xs text-[#00d4ff]/60 tracking-widest"
          >
            ◆ CRAFTED WITH PRECISION
          </motion.p>
        </div>
      </div>
    </footer>
  );
}
