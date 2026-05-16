"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Send, Mail, MessageSquare, User, CheckCircle } from "lucide-react";
import MagneticButton from "./MagneticButton";

export default function ContactSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", projectType: "", message: "" });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const projectType = formData.get("projectType") as string;
    const message = formData.get("message") as string;

    const whatsappText = `🔥 *طلب جديد من موقع AbsyCode* 🔥
👤 *الاسم:* ${name}
📧 *الإيميل:* ${email}
🛠️ *نوع المشروع:* ${projectType}
📝 *الرسالة:* ${message}`;

    const encodedMessage = encodeURIComponent(whatsappText);
    const whatsappUrl = `https://wa.me/201121224328?text=${encodedMessage}`;
    
    window.open(whatsappUrl, "_blank");
    
    // Optional: Show success state
    setSent(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="section-pad relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 100%, rgba(0,212,255,0.06) 0%, transparent 70%)",
        }}
      />

      <div ref={ref} className="relative max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 } as any}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-12 bg-[#00d4ff]" />
              <span className="font-body text-[#00d4ff] text-sm tracking-[0.2em] uppercase">
                Contact Us
              </span>
            </div>
            <motion.h2
              className="font-display font-black gradient-text-silver leading-none mb-6"
              style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
            >
              {["Let's", "Build", "Something", "Great"].map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.2 + i * 0.1, ease: [0.22, 1, 0.36, 1] } as any}
                  className={i >= 2 ? "text-[#00d4ff] inline-block mr-[0.5em]" : "inline-block mr-[0.5em]"}
                >
                  {word}
                  {i === 1 && <br />}
                </motion.span>
              ))}
            </motion.h2>
            <p className="font-body text-[#8892a4] leading-relaxed mb-10" style={{ maxWidth: "480px" }}>
              Ready to bring your vision to life? Whether it's a web app, a
              custom ERP, an intelligent bot, or a complete brand experience —
              we're here to make it exceptional.
            </p>

            <div className="flex flex-col gap-5">
              {[
                { icon: Mail, label: "Email", value: "abdelrhmanalabsy@gmail.com" },
                { icon: MessageSquare, label: "Telegram", value: "@AbsyCodebot" },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="service-icon-wrap w-12 h-12">
                    <Icon size={18} />
                  </div>
                  <div>
                    <p className="font-body text-xs text-[#8892a4] tracking-wider uppercase">{label}</p>
                    <p className="font-body text-[#c8d0e0] font-medium">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Tech badges */}
            <div className="mt-12 flex flex-wrap gap-3">
              {["Next.js", "Python", "Frappe", "Figma", "Node.js", "Telegram API"].map((t) => (
                <span
                  key={t}
                  className="px-3 py-1.5 rounded-lg text-xs font-body text-[#8892a4] border border-white/8 bg-white/2"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15 } as any}
          >
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass rounded-2xl p-12 flex flex-col items-center justify-center gap-6 text-center min-h-[520px]"
              >
                <div className="w-20 h-20 rounded-full bg-[#00d4ff]/10 border border-[#00d4ff]/30 flex items-center justify-center text-[#00d4ff]">
                  <CheckCircle size={36} />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-white mb-2">Message Sent!</h3>
                  <p className="font-body text-[#8892a4] text-sm">
                    We'll get back to you within 24 hours.
                  </p>
                </div>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="glass rounded-2xl p-8 flex flex-col gap-5"
              >
                {/* Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-2">
                    <label className="font-body text-xs text-[#8892a4] tracking-widest uppercase">
                      Name
                    </label>
                    <div className="relative">
                      <User size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8892a4]" />
                      <input
                        className="input-field field-01 pl-10"
                        type="text"
                        name="name"
                        placeholder="Your name"
                        value={form.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-body text-xs text-[#8892a4] tracking-widest uppercase">
                      Email
                    </label>
                    <div className="relative">
                      <Mail size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8892a4]" />
                      <input
                        className="input-field field-01 pl-10"
                        type="email"
                        name="email"
                        placeholder="your@email.com"
                        value={form.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Project type */}
                <div className="flex flex-col gap-2">
                  <label className="font-body text-xs text-[#8892a4] tracking-widest uppercase">
                    Project Type
                  </label>
                  <select
                    className="input-field"
                    name="projectType"
                    value={form.projectType}
                    onChange={handleChange}
                    required
                    style={{ background: "rgba(255,255,255,0.03)", cursor: "none" }}
                  >
                    <option value="" disabled>Select a service...</option>
                    <option value="Full-Stack Web Development">Full-Stack Web Development</option>
                    <option value="Custom ERP System">Custom ERP System</option>
                    <option value="Telegram Bot">Telegram Bot</option>
                    <option value="UI/UX Design">UI/UX Design</option>
                    <option value="Other / Not Sure Yet">Other / Not Sure Yet</option>
                  </select>
                </div>

                {/* Message */}
                <div className="flex flex-col gap-2">
                  <label className="font-body text-xs text-[#8892a4] tracking-widest uppercase">
                    Message
                  </label>
                  <textarea
                    className="input-field resize-none"
                    name="message"
                    placeholder="Tell us about your project..."
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Submit */}
                <MagneticButton
                  type="submit"
                  disabled={sending}
                  className="btn-primary w-full justify-center mt-2 disabled:opacity-70"
                >
                  {sending ? (
                    <>
                      <span className="flex items-center gap-2">
                        Sending
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" } as any}
                        >
                          <Send size={14} className="relative z-10" />
                        </motion.div>
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="flex items-center gap-2">
                        Send Message
                        <Send size={14} className="relative z-10" />
                      </span>
                    </>
                  )}
                </MagneticButton>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
