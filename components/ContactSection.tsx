"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Send,
  Mail,
  MessageSquare,
  Phone,
  CheckCircle,
  Clock,
  Zap,
  Shield,
  ArrowUpRight,
  Code2,
  LayoutDashboard,
  Bot,
  Palette,
  Anchor,
  Sparkles,
} from "lucide-react";
import MagneticButton from "./MagneticButton";

/* ── Service Options ─────────────────────────────────────────── */

const serviceOptions = [
  {
    id: "web",
    label: "Website Development",
    sub: "Web Architecture",
    icon: Code2,
    color: "#00d4ff",
  },
  {
    id: "erp",
    label: "Custom ERP Systems",
    sub: "Managed & Hosted",
    icon: LayoutDashboard,
    color: "#7c3aed",
  },
  {
    id: "bots",
    label: "AI Bots & Automation",
    sub: "Intelligent Agents",
    icon: Bot,
    color: "#059669",
  },
  {
    id: "ux",
    label: "UI/UX & Digital Design",
    sub: "Conversion-Focused",
    icon: Palette,
    color: "#f59e0b",
  },
  {
    id: "marine",
    label: "Marine & Tourism",
    sub: "Booking Platforms",
    icon: Anchor,
    color: "#06b6d4",
  },
  {
    id: "other",
    label: "Something Else",
    sub: "Not Sure Yet",
    icon: Sparkles,
    color: "#8892a4",
  },
];

/* ── Component ───────────────────────────────────────────────── */

export default function ContactSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const [sent, setSent] = useState(false);
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const handleBlur = (field: string) =>
    setTouched((prev) => ({ ...prev, [field]: true }));

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const selected = serviceOptions.find((s) => s.id === selectedService);

    const whatsappText = `🔥 *New Project Request — AbsyCode* 🔥
👤 *Name:* ${form.name}
📧 *Email:* ${form.email}
📱 *Phone:* ${form.phone || "Not provided"}
🛠️ *Service:* ${selected?.label || "Not selected"}
📝 *Details:* ${form.message}`;

    const encoded = encodeURIComponent(whatsappText);
    window.open(`https://wa.me/201121224328?text=${encoded}`, "_blank");
    setSent(true);
  };

  const inputClass =
    "w-full px-4 py-3.5 sm:py-4 bg-white/[0.03] border border-white/[0.08] rounded-xl text-white font-body text-sm placeholder:text-[#8892a4]/60 outline-none transition-all duration-300 focus:border-[#00d4ff]/50 focus:bg-[#00d4ff]/[0.03] focus:shadow-[0_0_0_4px_rgba(0,212,255,0.06)]";

  return (
    <section id="contact" className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 40% at 50% 100%, rgba(0,212,255,0.05) 0%, transparent 60%)",
          }}
        />
      </div>

      <div
        ref={ref}
        className="relative max-w-[1400px] mx-auto px-5 sm:px-6 md:px-12 lg:px-20 py-24 sm:py-32 md:py-40"
      >
        {/* ── Header ──────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-12 sm:mb-16 md:mb-20"
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="h-px w-12 bg-[#00d4ff]" />
            <span className="font-body text-[#00d4ff] text-sm tracking-[0.2em] uppercase">
              Contact Us
            </span>
          </div>
          <h2 className="font-display font-black text-white leading-[0.95] text-4xl md:text-6xl lg:text-7xl">
            Let&apos;s Build
            <br />
            <span className="text-[#00d4ff]">Something Great</span>
          </h2>
        </motion.div>

        {/* ── 2-Column Grid ───────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-16 items-start">
          {/* ── Left: Value Prop ──────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="flex flex-col gap-8"
          >
            {/* Description */}
            <p className="font-body text-[#8892a4] text-sm sm:text-base leading-relaxed max-w-lg">
              Ready to bring your vision to life? Whether it&apos;s a high-performance
              website, a custom ERP, an AI-powered bot, or a complete brand
              experience — we engineer solutions that move businesses forward.
            </p>

            {/* Contact channels */}
            <div className="flex flex-col gap-4">
              {[
                {
                  icon: Mail,
                  label: "Email",
                  value: "abdelrhmanalabsy@gmail.com",
                  href: "mailto:abdelrhmanalabsy@gmail.com",
                },
                {
                  icon: MessageSquare,
                  label: "Telegram",
                  value: "@AbsyCodebot",
                  href: "https://t.me/AbsyCodebot",
                },
                {
                  icon: Phone,
                  label: "WhatsApp",
                  value: "+20 112 122 4328",
                  href: "https://wa.me/201121224328",
                },
              ].map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group/ch flex items-center gap-4 p-3.5 sm:p-4 rounded-xl border border-white/[0.05] bg-white/[0.02] hover:border-[#00d4ff]/20 hover:bg-[#00d4ff]/[0.03] transition-all duration-300"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#00d4ff]/8 border border-[#00d4ff]/15 flex items-center justify-center text-[#00d4ff] flex-shrink-0 group-hover/ch:bg-[#00d4ff]/12 transition-colors duration-300">
                    <Icon size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-body text-[10px] sm:text-[11px] text-[#8892a4] tracking-wider uppercase mb-0.5">
                      {label}
                    </p>
                    <p className="font-body text-sm text-[#c8d0e0] font-medium truncate group-hover/ch:text-[#00d4ff] transition-colors duration-300">
                      {value}
                    </p>
                  </div>
                  <ArrowUpRight
                    size={14}
                    className="text-[#8892a4] opacity-0 group-hover/ch:opacity-100 transition-opacity duration-300 flex-shrink-0"
                  />
                </a>
              ))}
            </div>

            {/* Why work with us */}
            <div className="p-5 sm:p-6 rounded-2xl border border-white/[0.05] bg-white/[0.02]">
              <p className="font-body text-[11px] text-[#8892a4] tracking-[0.2em] uppercase font-semibold mb-4">
                Why Work With Us
              </p>
              <div className="flex flex-col gap-3">
                {[
                  { icon: Clock, text: "Response within 24 hours" },
                  { icon: Zap, text: "Free project consultation" },
                  { icon: Shield, text: "Transparent pricing & timelines" },
                  { icon: CheckCircle, text: "Full-stack delivery, start to finish" },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-3">
                    <Icon
                      size={14}
                      className="text-[#00d4ff] flex-shrink-0"
                    />
                    <span className="font-body text-sm text-[#c8d0e0]">
                      {text}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech badges */}
            <div className="flex flex-wrap gap-2">
              {[
                "Next.js",
                "Python",
                "Frappe",
                "Figma",
                "Node.js",
                "Telegram API",
              ].map((t) => (
                <span
                  key={t}
                  className="px-3 py-1.5 rounded-lg text-xs font-body text-[#8892a4] border border-white/[0.06] bg-white/[0.02] hover:border-[#00d4ff]/20 hover:text-[#c8d0e0] transition-colors duration-200"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>

          {/* ── Right: Form ───────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="glass rounded-2xl sm:rounded-3xl border border-white/[0.06] p-8 sm:p-12 flex flex-col items-center justify-center gap-6 text-center min-h-[480px] sm:min-h-[560px]"
                >
                  <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-full bg-[#00d4ff]/10 border border-[#00d4ff]/30 flex items-center justify-center text-[#00d4ff]">
                    <CheckCircle size={36} />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-2">
                      Message Received!
                    </h3>
                    <p className="font-body text-[#8892a4] text-sm sm:text-base">
                      We&apos;ll get back to you within 24 hours.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setSent(false);
                      setSelectedService(null);
                      setForm({ name: "", email: "", phone: "", message: "" });
                      setTouched({});
                    }}
                    className="font-body text-sm text-[#00d4ff] hover:underline cursor-pointer mt-4"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="relative glass rounded-2xl sm:rounded-3xl border border-white/[0.06] overflow-hidden"
                >
                  {/* Top accent */}
                  <div
                    className="absolute top-0 left-0 right-0 h-px"
                    style={{
                      background:
                        "linear-gradient(90deg, transparent, #00d4ff40, transparent)",
                    }}
                  />

                  <div className="relative z-10 p-6 sm:p-8 md:p-10 flex flex-col gap-6">
                    {/* Service Selection */}
                    <div>
                      <label className="font-body text-[11px] sm:text-xs text-[#8892a4] tracking-[0.2em] uppercase font-semibold block mb-3">
                        What Do You Need?
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-2.5">
                        {serviceOptions.map((s) => {
                          const isActive = selectedService === s.id;
                          const Icon = s.icon;
                          return (
                            <button
                              key={s.id}
                              type="button"
                              onClick={() => setSelectedService(s.id)}
                              className={`relative p-3 sm:p-3.5 rounded-xl border text-left transition-all duration-300 ${
                                isActive
                                  ? "border-transparent"
                                  : "border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/[0.1]"
                              }`}
                              style={
                                isActive
                                  ? {
                                      borderColor: `${s.color}40`,
                                      background: `${s.color}10`,
                                    }
                                  : undefined
                              }
                            >
                              {isActive && (
                                <motion.div
                                  layoutId="service-glow"
                                  className="absolute inset-0 rounded-xl pointer-events-none"
                                  style={{
                                    boxShadow: `0 0 20px ${s.color}15, inset 0 0 20px ${s.color}08`,
                                  }}
                                  transition={{
                                    type: "spring",
                                    stiffness: 300,
                                    damping: 30,
                                  }}
                                />
                              )}
                              <div className="relative z-10 flex items-center gap-2.5">
                                <Icon
                                  size={15}
                                  style={{ color: isActive ? s.color : "#8892a4" }}
                                  className="flex-shrink-0 transition-colors duration-300"
                                />
                                <div className="min-w-0">
                                  <p
                                    className="font-display font-bold text-xs sm:text-[13px] leading-tight transition-colors duration-300 truncate"
                                    style={{
                                      color: isActive ? "#f0f4ff" : "#c8d0e0",
                                    }}
                                  >
                                    {s.label}
                                  </p>
                                  <p className="font-body text-[9px] sm:text-[10px] text-[#8892a4]/60 uppercase tracking-wider mt-0.5 truncate">
                                    {s.sub}
                                  </p>
                                </div>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Name & Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                      <div>
                        <label className="font-body text-[11px] sm:text-xs text-[#8892a4] tracking-[0.2em] uppercase font-semibold block mb-3">
                          Name
                        </label>
                        <div className="relative">
                          <input
                            className={inputClass}
                            type="text"
                            name="name"
                            placeholder="Your name"
                            value={form.name}
                            onChange={(e) =>
                              setForm({ ...form, name: e.target.value })
                            }
                            onBlur={() => handleBlur("name")}
                            required
                          />
                          {touched.name && !form.name && (
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-red-400 font-body">
                              Required
                            </span>
                          )}
                        </div>
                      </div>
                      <div>
                        <label className="font-body text-[11px] sm:text-xs text-[#8892a4] tracking-[0.2em] uppercase font-semibold block mb-3">
                          Email
                        </label>
                        <div className="relative">
                          <input
                            className={inputClass}
                            type="email"
                            name="email"
                            placeholder="you@email.com"
                            value={form.email}
                            onChange={(e) =>
                              setForm({ ...form, email: e.target.value })
                            }
                            onBlur={() => handleBlur("email")}
                            required
                          />
                          {touched.email && !form.email && (
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-red-400 font-body">
                              Required
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="font-body text-[11px] sm:text-xs text-[#8892a4] tracking-[0.2em] uppercase font-semibold block mb-3">
                        Phone / WhatsApp{" "}
                        <span className="text-[#8892a4]/40 normal-case tracking-normal">
                          (optional)
                        </span>
                      </label>
                      <input
                        className={inputClass}
                        type="tel"
                        name="phone"
                        placeholder="+20 103 294 4616"
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                      />
                    </div>

                    {/* Message */}
                    <div>
                      <label className="font-body text-[11px] sm:text-xs text-[#8892a4] tracking-[0.2em] uppercase font-semibold block mb-3">
                        Project Details
                      </label>
                      <textarea
                        className={`${inputClass} resize-none`}
                        name="message"
                        placeholder="Tell us about your project, goals, and timeline..."
                        rows={4}
                        value={form.message}
                        onChange={(e) =>
                          setForm({ ...form, message: e.target.value })
                        }
                        onBlur={() => handleBlur("message")}
                        required
                      />
                      {touched.message && !form.message && (
                        <span className="text-[10px] text-red-400 font-body mt-1 block">
                          Please describe your project
                        </span>
                      )}
                    </div>

                    {/* Submit */}
                    <MagneticButton
                      type="submit"
                      className="btn-primary w-full justify-center mt-1"
                    >
                      <span className="flex items-center gap-2">
                        Send Message
                        <Send size={14} className="relative z-10" />
                      </span>
                    </MagneticButton>

                    <p className="font-body text-[10px] sm:text-[11px] text-[#8892a4] text-center">
                      Opens WhatsApp · We typically respond within 24 hours
                    </p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
