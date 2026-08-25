<<<<<<< HEAD
=======
import React, { useState } from "react";
import { motion } from "framer-motion";
>>>>>>> a0deadb (feat: initialize project structure with core components, theme context, and asset files)
import {
  Mail,
  Phone,
  MapPin,
<<<<<<< HEAD
  GitBranch,
  BadgeCheck,
} from "lucide-react";

function Contact() {
  return (
    <section
      id="contact"
      className="
        relative
        max-w-7xl
        mx-auto
        px-6
        py-24
        overflow-hidden
      "
    >

      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-cyan-500/20 blur-[120px]" />

      <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-500/20 blur-[120px]" />

      {/* Heading */}
      <div className="text-center mb-20 relative z-10">

        <p className="text-cyan-400 uppercase tracking-[5px] text-sm mb-4 animate-pulse">
          Contact
        </p>

        <h2 className="text-5xl md:text-6xl font-black text-white">
          Get In Touch
        </h2>

        <div className="w-28 h-0.5 bg-cyan-400 mx-auto mt-5 rounded-full" />

      </div>

      {/* Contact Card */}
      <div
        className="
          relative
          rounded-4xl
          p-px
          bg-linear-to-r
          from-cyan-500/40
          to-purple-500/30
          hover:from-cyan-400
          hover:to-cyan-300
          transition-all
          duration-700
          hover:-translate-y-2
        "
      >

        {/* Inner Card */}
        <div
          className="
            relative
            grid
            lg:grid-cols-2
            gap-10
            bg-[#0b0f19]/95
            backdrop-blur-xl
            rounded-4xl
            overflow-hidden
            p-8
            md:p-12
          "
        >

          {/* Animated Glow */}
          <div
            className="
              absolute
              inset-0
              opacity-0
              hover:opacity-100
              transition
              duration-700
              bg-linear-to-r
              from-cyan-500/5
              to-purple-500/5
            "
          />

          {/* LEFT SIDE */}
          <div className="relative z-10">

            <h3 className="text-4xl font-bold text-white mb-6">
              Let's Work Together
            </h3>

            <p className="text-gray-400 leading-8 mb-10 text-lg">
              I’m interested in full-stack web development,
              machine learning projects, and software engineering
              opportunities. Feel free to connect with me for
              internships, collaborations, or freelance projects.
            </p>

            {/* Contact Info */}
            <div className="space-y-8">

              {/* Email */}
              <div
                className="
                  flex
                  items-center
                  gap-5
                  group
                  hover:translate-x-2
                  transition-all
                  duration-300
                "
              >

                <div
                  className="
                    w-16
                    h-16
                    rounded-full
                    bg-cyan-500/10
                    border
                    border-cyan-400/20
                    flex
                    items-center
                    justify-center
                    group-hover:scale-110
                    group-hover:bg-cyan-500/20
                    transition-all
                    duration-300
                  "
                >

                  <Mail
                    size={28}
                    className="text-cyan-400"
                  />

                </div>

                <div>

                  <p className="text-gray-400 text-sm">
                    Email
                  </p>

                  <p className="text-white text-lg font-semibold">
                    pandikarthi567@gmail.com
                  </p>

                </div>

              </div>

              {/* Phone */}
              <div
                className="
                  flex
                  items-center
                  gap-5
                  group
                  hover:translate-x-2
                  transition-all
                  duration-300
                "
              >

                <div
                  className="
                    w-16
                    h-16
                    rounded-full
                    bg-cyan-500/10
                    border
                    border-cyan-400/20
                    flex
                    items-center
                    justify-center
                    group-hover:scale-110
                    group-hover:bg-cyan-500/20
                    transition-all
                    duration-300
                  "
                >

                  <Phone
                    size={28}
                    className="text-cyan-400"
                  />

                </div>

                <div>

                  <p className="text-gray-400 text-sm">
                    Phone & Whatsapp
                  </p>

                  <p className="text-white text-lg font-semibold">
                    +91 9025555530
                  </p>

                </div>

              </div>

              {/* Location */}
              <div
                className="
                  flex
                  items-center
                  gap-5
                  group
                  hover:translate-x-2
                  transition-all
                  duration-300
                "
              >

                <div
                  className="
                    w-16
                    h-16
                    rounded-full
                    bg-cyan-500/10
                    border
                    border-cyan-400/20
                    flex
                    items-center
                    justify-center
                    group-hover:scale-110
                    group-hover:bg-cyan-500/20
                    transition-all
                    duration-300
                  "
                >

                  <MapPin
                    size={28}
                    className="text-cyan-400"
                  />

                </div>

                <div>

                  <p className="text-gray-400 text-sm">
                    Location
                  </p>

                  <p className="text-white text-lg font-semibold">
                    Virudhunagar, Tamil Nadu, India.
                  </p>

                </div>

              </div>

            </div>

            {/* Social Links */}
            <div className="flex gap-5 mt-12">

              {/* GitHub */}
              <a
                href="https://github.com/pandikarthi567-commits"
                target="_blank"
                rel="noreferrer"
                className="
                  w-16
                  h-16
                  rounded-full
                  border
                  border-white/10
                  flex
                  items-center
                  justify-center
                  text-white
                  bg-white/5
                  hover:bg-cyan-500
                  hover:border-cyan-500
                  hover:scale-110
                  transition-all
                  duration-300
                "
              >

                <GitBranch size={28} />

              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/karthik-p-55986a385/"
                target="_blank"
                rel="noreferrer"
                className="
                  w-16
                  h-16
                  rounded-full
                  border
                  border-white/10
                  flex
                  items-center
                  justify-center
                  text-white
                  bg-white/5
                  hover:bg-cyan-500
                  hover:border-cyan-500
                  hover:scale-110
                  transition-all
                  duration-300
                "
              >

                <BadgeCheck size={28} />

              </a>

            </div>

          </div>

          {/* RIGHT SIDE */}
          <div
            className="
              relative
              z-10
              flex
              items-center
              justify-center
            "
          >

            <div
              className="
                w-full
                h-full
                rounded-[30px]
                border
                border-cyan-400/10
                bg-linear-to-br
                from-cyan-500/10
                to-purple-500/10
                flex
                flex-col
                items-center
                justify-center
                text-center
                p-10
                hover:scale-[1.02]
                transition-all
                duration-500
              "
            >

              <div
                className="
                  w-28
                  h-28
                  rounded-full
                  bg-cyan-500/10
                  border
                  border-cyan-400/20
                  flex
                  items-center
                  justify-center
                  mb-8
                  animate-bounce
                "
              >

                <Mail
                  size={50}
                  className="text-cyan-400"
                />

              </div>

              <h3 className="text-3xl font-bold text-white mb-4">
                Ready To Connect
              </h3>

              <p className="text-gray-400 leading-8 text-lg max-w-md">
                Feel free to reach out through email,
                GitHub, or LinkedIn for project discussions,
                internships, collaborations, and opportunities.
              </p>

            </div>

          </div>
=======
  Send,
  CheckCircle2,
  Copy,
  MessageSquare,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useTheme } from "../context/ThemeContext";

function Contact() {
  const { isDark } = useTheme();
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("pandikarthi567@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate sending email / opening mailto
    const mailtoUrl = `mailto:pandikarthi567@gmail.com?subject=${encodeURIComponent(
      formData.subject || "Portfolio Contact Inquiry"
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;
    window.location.href = mailtoUrl;
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 4000);
  };

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 px-4 sm:px-6 md:px-10 lg:px-16 overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-indigo-600/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16 sm:mb-20"
        >
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-mono mb-3 ${
            isDark
              ? "bg-cyan-950/60 border-cyan-500/30 text-cyan-300"
              : "bg-cyan-50 border-cyan-200 text-cyan-700 font-semibold"
          }`}>
            <Mail size={12} />
            <span>LET'S BUILD SOMETHING GREAT</span>
          </div>
          <h2 className={`text-3xl sm:text-5xl font-extrabold tracking-tight ${
            isDark ? "text-white" : "text-slate-900"
          }`}>
            Get In <span className="bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-indigo-500 mx-auto mt-4 rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* LEFT: Direct Contact Cards (5 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
              className={`relative p-6 sm:p-8 rounded-3xl border backdrop-blur-xl shadow-xl flex flex-col gap-6 group ${
                isDark
                  ? "bg-slate-900/70 border-slate-800"
                  : "bg-white border-slate-200 shadow-[0_15px_40px_rgba(0,0,0,0.06)]"
              }`}
            >
              {/* Backlight Ambient Glow */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="relative z-10 flex flex-col gap-6">
                <div>
                  <h3 className={`text-xl font-bold mb-2 ${
                    isDark ? "text-white" : "text-slate-900"
                  }`}>
                    Contact Information
                  </h3>
                  <p className={`text-xs sm:text-sm leading-relaxed ${
                    isDark ? "text-slate-400" : "text-slate-600"
                  }`}>
                    I am actively seeking opportunities in Full Stack Web Development (MERN), Software Development, and AI Engineering.
                  </p>
                </div>

                {/* Email Card with Copy Button */}
                <motion.div
                  whileHover={{ scale: 1.02, x: 3 }}
                  transition={{ duration: 0.2 }}
                  className={`p-4 rounded-2xl border flex items-center justify-between gap-3 group/item transition-all shadow-sm ${
                    isDark
                      ? "bg-slate-950/80 border-slate-800 hover:border-cyan-500/50 hover:shadow-[0_0_20px_rgba(6,182,212,0.15)]"
                      : "bg-slate-50 border-slate-200 hover:border-cyan-400 hover:shadow-md"
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-500 flex-shrink-0 group-hover/item:scale-110 transition-transform">
                      <Mail size={18} />
                    </div>
                    <div className="min-w-0">
                      <p className={`text-[11px] font-mono ${isDark ? "text-slate-400" : "text-slate-500"}`}>Email Address</p>
                      <p className={`text-xs sm:text-sm font-semibold truncate ${
                        isDark ? "text-white" : "text-slate-900"
                      }`}>
                        pandikarthi567@gmail.com
                      </p>
                    </div>
                  </div>

                  <motion.button
                    onClick={handleCopyEmail}
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.85 }}
                    title="Copy email to clipboard"
                    className={`p-2 rounded-lg transition-colors flex-shrink-0 cursor-pointer shadow-sm ${
                      isDark
                        ? "bg-slate-900 text-slate-400 hover:text-cyan-300 hover:bg-slate-800"
                        : "bg-white text-slate-600 hover:text-cyan-600 hover:bg-slate-100 border border-slate-200"
                    }`}
                  >
                    {copied ? <CheckCircle2 size={16} className="text-emerald-500" /> : <Copy size={16} />}
                  </motion.button>
                </motion.div>

                {/* Phone / WhatsApp Card */}
                <motion.a
                  href="https://wa.me/919025555530"
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.02, x: 3 }}
                  transition={{ duration: 0.2 }}
                  className={`p-4 rounded-2xl border flex items-center justify-between gap-3 group/item transition-all shadow-sm ${
                    isDark
                      ? "bg-slate-950/80 border-slate-800 hover:border-emerald-500/50 hover:shadow-[0_0_20px_rgba(16,185,129,0.15)]"
                      : "bg-slate-50 border-slate-200 hover:border-emerald-400 hover:shadow-md"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 flex-shrink-0 group-hover/item:scale-110 transition-transform">
                      <Phone size={18} />
                    </div>
                    <div>
                      <p className={`text-[11px] font-mono ${isDark ? "text-slate-400" : "text-slate-500"}`}>Phone & WhatsApp</p>
                      <p className={`text-xs sm:text-sm font-semibold ${
                        isDark ? "text-white" : "text-slate-900"
                      }`}>
                        +91 9025555530
                      </p>
                    </div>
                  </div>
                  <ExternalLink size={15} className={`transition-all group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 ${
                    isDark ? "text-slate-500 group-hover/item:text-emerald-400" : "text-slate-400 group-hover/item:text-emerald-600"
                  }`} />
                </motion.a>

                {/* Location Card */}
                <motion.div
                  whileHover={{ scale: 1.02, x: 3 }}
                  transition={{ duration: 0.2 }}
                  className={`p-4 rounded-2xl border flex items-center gap-3.5 group/item transition-all shadow-sm ${
                    isDark ? "bg-slate-950/80 border-slate-800 hover:border-indigo-500/50" : "bg-slate-50 border-slate-200 hover:border-indigo-400 hover:shadow-md"
                  }`}
                >
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-500 flex-shrink-0 group-hover/item:scale-110 transition-transform">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className={`text-[11px] font-mono ${isDark ? "text-slate-400" : "text-slate-500"}`}>Location</p>
                    <p className={`text-xs sm:text-sm font-semibold ${
                      isDark ? "text-white" : "text-slate-900"
                    }`}>
                      Virudhunagar, Tamil Nadu, India
                    </p>
                  </div>
                </motion.div>

                {/* Social Channels */}
                <div className={`pt-4 border-t ${
                  isDark ? "border-slate-800/80" : "border-slate-100"
                }`}>
                  <p className={`text-xs font-mono mb-3 ${
                    isDark ? "text-slate-400" : "text-slate-500"
                  }`}>Connect on Socials</p>
                  <div className="flex items-center gap-3">
                    <motion.a
                      href="https://github.com/pandikarthi567-commits"
                      target="_blank"
                      rel="noreferrer"
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ type: "spring", stiffness: 400, damping: 15 }}
                      className={`flex-1 py-2.5 px-3 rounded-xl border flex items-center justify-center gap-2 text-xs font-semibold transition-all group ${
                        isDark
                          ? "bg-slate-950 border-slate-800 text-slate-300 hover:text-white hover:border-cyan-500/40 hover:bg-slate-800"
                          : "bg-slate-50 border-slate-200 text-slate-700 hover:text-cyan-700 hover:border-cyan-300 hover:bg-slate-100 shadow-sm"
                      }`}
                    >
                      <FaGithub size={16} className="group-hover:rotate-12 transition-transform duration-300" />
                      <span>GitHub</span>
                    </motion.a>

                    <motion.a
                      href="https://www.linkedin.com/in/karthik-p-55986a385/"
                      target="_blank"
                      rel="noreferrer"
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ type: "spring", stiffness: 400, damping: 15 }}
                      className={`flex-1 py-2.5 px-3 rounded-xl border flex items-center justify-center gap-2 text-xs font-semibold transition-all group ${
                        isDark
                          ? "bg-slate-950 border-slate-800 text-slate-300 hover:text-white hover:border-indigo-500/40 hover:bg-slate-800"
                          : "bg-slate-50 border-slate-200 text-slate-700 hover:text-indigo-700 hover:border-indigo-300 hover:bg-slate-100 shadow-sm"
                      }`}
                    >
                      <FaLinkedin size={16} className="group-hover:scale-110 transition-transform duration-300" />
                      <span>LinkedIn</span>
                    </motion.a>
                  </div>
                </div>
              </div>

            </motion.div>
          </motion.div>

          {/* RIGHT: Interactive Message Form (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-7"
          >
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
              className={`relative p-6 sm:p-8 md:p-10 rounded-3xl border backdrop-blur-xl shadow-xl group ${
                isDark
                  ? "bg-slate-900/70 border-slate-800 hover:border-cyan-500/30"
                  : "bg-white border-slate-200 shadow-[0_15px_40px_rgba(0,0,0,0.06)] hover:border-cyan-400/50"
              }`}
            >
              {/* Backlight Ambient Glow */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500/20 to-cyan-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="relative z-10">
                <h3 className={`text-xl font-bold mb-2 flex items-center gap-2 ${
                  isDark ? "text-white" : "text-slate-900"
                }`}>
                  <MessageSquare size={20} className="text-cyan-500" />
                  <span>Send a Direct Message</span>
                </h3>
                <p className={`text-xs sm:text-sm mb-6 ${
                  isDark ? "text-slate-400" : "text-slate-500"
                }`}>
                  Fill out the quick form below to launch your email client with a prefilled message.
                </p>

                {formSubmitted && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6 p-4 rounded-xl bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm flex items-center gap-2.5 shadow-md"
                  >
                    <CheckCircle2 size={18} />
                    <span>Opening mail client... Thank you for reaching out!</span>
                  </motion.div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={`block text-xs font-mono mb-1.5 ${
                        isDark ? "text-slate-400" : "text-slate-600"
                      }`}>
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={`w-full px-4 py-3 rounded-xl border text-xs sm:text-sm focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all ${
                          isDark
                            ? "bg-slate-950 border-slate-800 text-white placeholder:text-slate-600"
                            : "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 shadow-inner"
                        }`}
                      />
                    </div>

                    <div>
                      <label className={`block text-xs font-mono mb-1.5 ${
                        isDark ? "text-slate-400" : "text-slate-600"
                      }`}>
                        Your Email *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={`w-full px-4 py-3 rounded-xl border text-xs sm:text-sm focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all ${
                          isDark
                            ? "bg-slate-950 border-slate-800 text-white placeholder:text-slate-600"
                            : "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 shadow-inner"
                        }`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={`block text-xs font-mono mb-1.5 ${
                      isDark ? "text-slate-400" : "text-slate-600"
                    }`}>
                      Subject *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Job Opportunity / Collaboration"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl border text-xs sm:text-sm focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all ${
                        isDark
                          ? "bg-slate-950 border-slate-800 text-white placeholder:text-slate-600"
                          : "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 shadow-inner"
                      }`}
                    />
                  </div>

                  <div>
                    <label className={`block text-xs font-mono mb-1.5 ${
                      isDark ? "text-slate-400" : "text-slate-600"
                    }`}>
                      Message *
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Hello Karthik, I would like to discuss..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl border text-xs sm:text-sm focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all resize-none ${
                        isDark
                          ? "bg-slate-950 border-slate-800 text-white placeholder:text-slate-600"
                          : "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 shadow-inner"
                      }`}
                    />
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.96 }}
                    transition={{ type: "spring", stiffness: 400, damping: 15 }}
                    className="group relative w-full py-4 px-6 rounded-xl font-bold text-sm text-slate-950 bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400 hover:from-cyan-300 hover:to-indigo-300 shadow-xl shadow-cyan-500/25 btn-glow-pulse animate-shimmer flex items-center justify-center gap-2.5 transition-all duration-300 cursor-pointer overflow-hidden"
                  >
                    <Send size={17} className="transition-transform duration-300 group-hover:translate-x-1.5 group-hover:-translate-y-1" />
                    <span className="relative z-10 font-bold tracking-wide">Send Message</span>
                  </motion.button>
                </form>
              </div>
            </motion.div>
          </motion.div>
>>>>>>> a0deadb (feat: initialize project structure with core components, theme context, and asset files)

        </div>

      </div>
<<<<<<< HEAD

=======
>>>>>>> a0deadb (feat: initialize project structure with core components, theme context, and asset files)
    </section>
  );
}

export default Contact;