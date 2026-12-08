import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  Copy,
  CheckCircle2,
  ExternalLink,
  Send,
  RotateCw,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { PROFILE } from "../data/portfolioData";
import { useTheme } from "../context/ThemeContext";

export default function Contact() {
  const { isDark } = useTheme();
  const [copied, setCopied] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [cardTilt, setCardTilt] = useState({ rx: 0, ry: 0 });
  const cardWrapRef = useRef(null);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      `Portfolio Inquiry from ${formData.name || "Visitor"}`
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    )}`;
    window.location.href = mailtoUrl;
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setFormData({ name: "", email: "", message: "" });
    }, 3500);
  };

  return (
    <section
      id="contact"
      className={`relative py-24 sm:py-32 px-5 sm:px-8 lg:px-14 transition-colors duration-500 ${
        isDark ? "bg-transparent text-zinc-100" : "bg-transparent text-zinc-900"
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* LEFT: Editorial Contact Info & Quick Form */}
          <div className="lg:col-span-6">
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-amber-400 mb-3">
              HAVE A PROJECT?
            </p>
            <h2 className="font-serif-editorial text-4xl sm:text-5xl md:text-6xl leading-tight mb-4">
              Let&apos;s <span className="italic text-amber-400">talk.</span>
            </h2>
            <p
              className={`text-sm sm:text-base leading-relaxed mb-8 max-w-lg ${
                isDark ? "text-zinc-400" : "text-zinc-600"
              }`}
            >
              Open to Full-Stack (MERN), C# / .NET, and Python AI engineering roles.
              Reach out directly or drop a quick note below.
            </p>

            {/* Quick Contact Rows */}
            <div className="space-y-3 mb-8">
              <div
                className={`p-3.5 rounded-2xl border flex items-center justify-between ${
                  isDark
                    ? "bg-[#111319] border-zinc-800/90"
                    : "bg-white border-stone-200 shadow-sm"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Mail size={16} className="text-amber-400 shrink-0" />
                  <span className="text-xs sm:text-sm font-mono truncate">
                    {PROFILE.email}
                  </span>
                </div>
                <button
                  onClick={handleCopy}
                  className="px-3 py-1 rounded-lg bg-amber-400/15 text-amber-400 text-xs font-mono flex items-center gap-1 cursor-pointer hover:bg-amber-400/25 transition"
                >
                  {copied ? <CheckCircle2 size={13} /> : <Copy size={13} />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <a
                  href={PROFILE.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className={`p-3 rounded-2xl border flex items-center justify-between text-xs font-mono transition ${
                    isDark
                      ? "bg-[#111319] border-zinc-800 hover:border-amber-400/40"
                      : "bg-white border-stone-200 hover:border-amber-500"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Phone size={14} className="text-emerald-400" /> WhatsApp
                  </span>
                  <ExternalLink size={12} className="opacity-50" />
                </a>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className={`p-3 rounded-2xl border flex items-center justify-between text-xs font-mono transition ${
                    isDark
                      ? "bg-[#111319] border-zinc-800 hover:border-amber-400/40"
                      : "bg-white border-stone-200 hover:border-amber-500"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <FaGithub size={14} /> GitHub
                  </span>
                  <ExternalLink size={12} className="opacity-50" />
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className={`p-3 rounded-2xl border flex items-center justify-between text-xs font-mono transition ${
                    isDark
                      ? "bg-[#111319] border-zinc-800 hover:border-amber-400/40"
                      : "bg-white border-stone-200 hover:border-amber-500"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <FaLinkedin size={14} className="text-sky-400" /> LinkedIn
                  </span>
                  <ExternalLink size={12} className="opacity-50" />
                </a>
              </div>
            </div>

            {/* Compact Message Form */}
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Your name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className={`px-4 py-2.5 rounded-xl border text-sm outline-none focus:border-amber-400 transition ${
                    isDark
                      ? "bg-[#111319] border-zinc-800 text-zinc-100"
                      : "bg-white border-stone-300 text-zinc-900"
                  }`}
                />
                <input
                  type="email"
                  required
                  placeholder="Your email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className={`px-4 py-2.5 rounded-xl border text-sm outline-none focus:border-amber-400 transition ${
                    isDark
                      ? "bg-[#111319] border-zinc-800 text-zinc-100"
                      : "bg-white border-stone-300 text-zinc-900"
                  }`}
                />
              </div>
              <textarea
                rows={3}
                required
                placeholder="Tell me about your role or project..."
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none focus:border-amber-400 transition resize-none ${
                  isDark
                    ? "bg-[#111319] border-zinc-800 text-zinc-100"
                    : "bg-white border-stone-300 text-zinc-900"
                }`}
              />
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-amber-400 hover:bg-amber-300 text-zinc-950 font-semibold text-sm inline-flex items-center gap-2 cursor-pointer transition"
              >
                <Send size={14} /> {sent ? "Opening mail app..." : "Send Message"}
              </button>
            </form>
          </div>

          {/* RIGHT: Interactive 3D Tilting & Flipping Business Card */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center">
            <div
              ref={cardWrapRef}
              onMouseMove={(e) => {
                const el = cardWrapRef.current;
                if (!el) return;
                const rect = el.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width;
                const y = (e.clientY - rect.top) / rect.height;
                setCardTilt({ rx: (0.5 - y) * 18, ry: (x - 0.5) * 18 });
              }}
              onMouseLeave={() => setCardTilt({ rx: 0, ry: 0 })}
              className="perspective-1200 w-full max-w-md"
            >
              <motion.div
                onClick={() => setFlipped((f) => !f)}
                animate={{
                  rotateX: cardTilt.rx,
                  rotateY: (flipped ? 180 : 0) + cardTilt.ry,
                }}
                whileHover={{ scale: 1.03 }}
                transition={{ type: "spring", stiffness: 200, damping: 22 }}
                className="relative w-full h-64 sm:h-72 cursor-pointer preserve-3d"
              >
                {/* FRONT OF BUSINESS CARD */}
                <div className="absolute inset-0 backface-hidden rounded-2xl bg-gradient-to-br from-[#141720] via-[#0e1017] to-[#08090d] border border-amber-400/35 shadow-[0_30px_80px_rgba(0,0,0,0.75)] p-7 flex flex-col justify-between overflow-hidden">
                  <div className="absolute inset-3 border border-amber-400/15 rounded-xl pointer-events-none" />
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase tracking-[0.28em] text-amber-300/70">
                      INDIA · IST
                    </span>
                    <span className="text-[10px] font-mono text-zinc-500 flex items-center gap-1">
                      <RotateCw size={11} /> Click to flip
                    </span>
                  </div>

                  <div className="text-center">
                    <p className="font-script text-3xl text-amber-300/90 mb-1">
                      {PROFILE.signature}
                    </p>
                    <h3 className="font-serif-editorial text-3xl sm:text-4xl text-zinc-100 tracking-wide">
                      {PROFILE.name}
                    </h3>
                    <p className="text-xs font-mono text-amber-400/90 mt-1">
                      {PROFILE.role}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500">
                    <span>MERN · .NET · AI</span>
                    <span>{PROFILE.email}</span>
                  </div>
                </div>

                {/* BACK OF BUSINESS CARD */}
                <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl bg-gradient-to-br from-[#1a1610] via-[#12100d] to-[#0a0908] border border-amber-400/45 shadow-[0_30px_80px_rgba(0,0,0,0.75)] p-7 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-amber-400">
                      DIRECT DETAILS
                    </span>
                    <span className="text-[10px] font-mono text-zinc-400 flex items-center gap-1">
                      <RotateCw size={11} /> Flip back
                    </span>
                  </div>

                  <div className="space-y-2.5 text-xs font-mono text-zinc-200">
                    <p>
                      <span className="text-amber-400">Email:</span> {PROFILE.email}
                    </p>
                    <p>
                      <span className="text-amber-400">Phone:</span> {PROFILE.phone}
                    </p>
                    <p>
                      <span className="text-amber-400">GitHub:</span> github.com/{PROFILE.githubHandle}
                    </p>
                    <p>
                      <span className="text-amber-400">Base:</span> {PROFILE.location}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-amber-400/20 flex items-center justify-between text-[11px] font-mono text-amber-200/70">
                    <span>Available for Full-Time &amp; Freelance</span>
                    <span>2026</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
