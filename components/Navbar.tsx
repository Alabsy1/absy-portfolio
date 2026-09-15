"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AbsyLogoIcon from "./AbsyLogoIcon";
import MagneticButton from "./MagneticButton";

gsap.registerPlugin(ScrollTrigger);

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = (href: string) => {
    setOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const yOffset = -80;
      const y = target.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <motion.nav
      ref={navRef}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "py-4 bg-[#080808]/80 backdrop-blur-xl border-b border-white/5"
          : "py-6"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 md:px-12 lg:px-20 grid grid-cols-[auto_1fr_auto] items-center">
        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleClick("#hero");
          }}
          className="flex items-center gap-3 group"
        >
          <div className="relative flex-shrink-0 transition-transform duration-300 group-hover:scale-110">
            <AbsyLogoIcon size={32} className="drop-shadow-[0_0_8px_rgba(0,212,255,0.5)] group-hover:drop-shadow-[0_0_16px_rgba(0,212,255,0.8)] transition-all duration-300" />
          </div>
          <span className="font-display font-bold text-lg text-white tracking-tight">
            Absy<span className="text-[#00d4ff]">Code</span>
          </span>
        </a>

        {/* Desktop Links — centered */}
        <div className="hidden md:flex items-center justify-center gap-12">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleClick(link.href);
              }}
              className="nav-link animated-underline"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA — right aligned */}
        <div className="hidden md:flex items-center justify-end">
          <MagneticButton
            href="#contact"
            onClick={(e: React.MouseEvent) => {
              e.preventDefault();
              handleClick("#contact");
            }}
            className="btn-primary"
          >
            <span>Get in Touch</span>
          </MagneticButton>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-[#c8d0e0] p-2 ml-auto"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden bg-[#0d0d0d]/95 backdrop-blur-xl border-b border-white/5"
          >
            <div className="flex flex-col gap-1.5 py-4 px-4">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleClick(link.href);
                  }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="text-[#c8d0e0] font-body text-base py-3 px-3 rounded-lg hover:bg-white/5 hover:text-white transition-colors duration-200"
                >
                  {link.label}
                </motion.a>
              ))}
              <div className="mt-3 pt-3 border-t border-white/5">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    handleClick("#contact");
                  }}
                  className="btn-primary w-full justify-center"
                >
                  <span>Get in Touch</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
