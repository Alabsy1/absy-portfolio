"use client";

import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  MessageSquare,
  Globe,
  ArrowUpRight,
} from "lucide-react";
import AbsyLogoIcon from "./AbsyLogoIcon";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const socials = [
  {
    label: "Telegram",
    href: "https://t.me/AbsyCodebot",
    icon: MessageSquare,
  },
  {
    label: "GitHub",
    href: "https://github.com/Alabsy1",
    icon: Globe,
  },
];

export default function Footer() {
  return (
    <footer className="relative bg-[#050506] text-white pt-20 sm:pt-32 md:pt-40 pb-16 sm:pb-20 px-5 sm:px-6 md:px-12 lg:px-20 border-t border-white/[0.06] overflow-hidden">
      {/* ── Background Watermark ──────────────────────────────── */}
      <div
        className="absolute inset-x-0 bottom-0 flex justify-center pointer-events-none select-none overflow-hidden z-0 opacity-[0.04]"
        aria-hidden="true"
      >
        <span className="font-display font-black text-[16vw] tracking-tighter leading-none text-white whitespace-nowrap">
          ABSYCODE
        </span>
      </div>

      {/* ── Main Footer Content ──────────────────────────────── */}
      <div className="relative z-10 max-w-[1400px] mx-auto">
        {/* ── 3-Column Grid ──────────────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_1fr] gap-12 lg:gap-16 mb-16 sm:mb-20">
          {/* ── Column 1: Brand ─────────────────────────────── */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#00d4ff]/8 border border-[#00d4ff]/20 flex items-center justify-center">
                <AbsyLogoIcon size={20} />
              </div>
              <span className="font-display font-bold text-lg text-white tracking-tight">
                Absy<span className="text-[#00d4ff]">Code</span>
              </span>
            </div>

            <p className="font-body text-sm text-[#8892a4] leading-relaxed max-w-xs">
              Engineering Scalable Web Solutions &amp; Intelligent Systems.
              Your vision, our execution.
            </p>

            <div className="flex gap-3">
              {socials.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="group/s w-10 h-10 rounded-xl border border-white/[0.06] bg-white/[0.02] flex items-center justify-center text-[#8892a4] hover:border-[#00d4ff]/25 hover:bg-[#00d4ff]/[0.06] hover:text-[#00d4ff] transition-all duration-300"
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* ── Column 2: Navigation ────────────────────────── */}
          <div>
            <p className="font-body text-[10px] sm:text-[11px] text-[#8892a4] tracking-[0.2em] uppercase font-semibold mb-6">
              Navigation
            </p>
            <div className="flex flex-col gap-4">
              {navLinks.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={(e) => {
                    e.preventDefault();
                    const target = document.querySelector(l.href);
                    if (target) {
                      const y =
                        target.getBoundingClientRect().top +
                        window.pageYOffset -
                        80;
                      window.scrollTo({ top: y, behavior: "smooth" });
                    }
                  }}
                  className="font-body text-sm text-[#8892a4] hover:text-[#c8d0e0] transition-colors duration-300 w-fit animated-underline"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>

          {/* ── Column 3: Find Us ───────────────────────────── */}
          <div>
            <p className="font-body text-[10px] sm:text-[11px] text-[#8892a4] tracking-[0.2em] uppercase font-semibold mb-6">
              Find Us
            </p>
            <div className="flex flex-col gap-5">
              <div className="flex items-start gap-3">
                <MapPin
                  size={15}
                  className="text-[#00d4ff] mt-0.5 flex-shrink-0"
                />
                <span className="font-body text-sm text-[#8892a4] leading-relaxed">
                  Hurghada, Red Sea, Egypt
                </span>
              </div>

              <a
                href="https://wa.me/201032944616"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 group/ph"
              >
                <Phone
                  size={15}
                  className="text-[#00d4ff] flex-shrink-0"
                />
                <span className="font-body text-sm text-[#8892a4] group-hover/ph:text-[#c8d0e0] transition-colors duration-300">
                  +20 103 294 4616
                </span>
                <ArrowUpRight
                  size={12}
                  className="text-[#8892a4]/40 opacity-0 group-hover/ph:opacity-100 transition-opacity duration-300"
                />
              </a>

              <a
                href="mailto:abdelrhmanalabsy@gmail.com"
                className="flex items-center gap-3 group/em"
              >
                <Mail
                  size={15}
                  className="text-[#00d4ff] flex-shrink-0"
                />
                <span className="font-body text-sm text-[#8892a4] group-hover/em:text-[#c8d0e0] transition-colors duration-300 truncate">
                  abdelrhmanalabsy@gmail.com
                </span>
                <ArrowUpRight
                  size={12}
                  className="text-[#8892a4]/40 opacity-0 group-hover/em:opacity-100 transition-opacity duration-300 flex-shrink-0"
                />
              </a>
            </div>
          </div>
        </div>

        {/* ── Divider ────────────────────────────────────────── */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/[0.06] to-transparent mb-10 sm:mb-12" />

        {/* ── Bottom Bar ─────────────────────────────────────── */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="font-body text-xs text-[#8892a4]">
            &copy; 2026 AbsyCode. All rights reserved.
          </p>
          <motion.p
            animate={{ opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="font-body text-[11px] text-[#00d4ff]/50 tracking-[0.15em] uppercase"
          >
            Crafted by AbsyCode
          </motion.p>
        </div>
      </div>
    </footer>
  );
}
