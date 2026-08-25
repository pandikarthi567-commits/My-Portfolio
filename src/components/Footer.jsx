<<<<<<< HEAD
import {
  GitBranch,
  BadgeCheck,
  Heart,
  ArrowUp,
  CalendarDays,
} from "lucide-react";

function Footer() {
  // Auto Updating Date
  const currentDate = new Date();

  const formattedDate = currentDate.toLocaleDateString(
    "en-IN",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );

  return (
    <footer
      className="
        relative
        overflow-hidden
        border-t
        border-cyan-400/10
        mt-20

        /* UPDATED BACKGROUND */
        bg-cyan-900/10 
      "
    >
      {/* ================================= */}
      {/* PREMIUM PURPLE + BLUE GLOW BACKGROUND */}
      {/* ================================= */}

      {/* Glow 1 */}
      <div
        className="
          absolute
          top-0
          left-0
          w-[450px]
          h-[450px]
          rounded-full
          bg-cyan-500/20
          blur-[150px]
        "
      />

      {/* Glow 2 */}
      <div
        className="
          absolute
          bottom-0
          right-0
          w-[500px]
          h-[500px]
          rounded-full
          bg-fuchsia-500/20
          blur-[170px]
        "
      />

      {/* Glow 3 */}
      <div
        className="
          absolute
          top-1/3
          left-1/2
          -translate-x-1/2
          w-[350px]
          h-[350px]
          rounded-full
          bg-blue-500/10
          blur-[140px]
        "
      />

      {/* Grid Overlay */}
      <div
        className="
          absolute
          inset-0
          opacity-[0.04]
          bg-linear-to-r
          from-cyan-500/40
          to-purple-500/30
          bg-size-[60px_60px]
        "
      />

      {/* ================================= */}
      {/* MAIN FOOTER */}
      {/* ================================= */}

      <div
        className="
          relative
          z-10
          max-w-7xl
          mx-auto
          px-6
          py-16
        "
      >
        {/* Top Section */}
        <div
          className="
            flex
            flex-col
            md:flex-row
            items-center
            justify-between
            gap-10
            border-b
            border-white/10
            pb-10
          "
        >
          {/* Logo & Description */}
          <div className="text-center md:text-left">
            <h2
              className="
                text-4xl
                font-black
                text-white
                tracking-wide
                hover:tracking-widest
                transition-all
                duration-500
              "
            >
              Karthik

              <span className="text-cyan-400 animate-pulse">
                .
              </span>
            </h2>

            <p className="text-gray-300 mt-4 leading-7 max-w-md">
              MERN Stack Developer passionate about
              building modern web applications,
              machine learning solutions,
              and scalable software products.
            </p>

            {/* Last Updated */}
            <div
              className="
                flex
                items-center
                justify-center
                md:justify-start
                gap-2
                mt-5
                text-sm
                text-cyan-300
              "
            >
              <CalendarDays size={16} />

              <span>
                Last Updated :
              </span>

              <span className="font-semibold text-white">
                {formattedDate}
              </span>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-5">
            {/* GitHub */}
            <a
              href="https://github.com/pandikarthi567-commits"
              target="_blank"
              rel="noreferrer"
              className="
                group
                w-14
                h-14
                rounded-full
                border
                border-white/10
                bg-white/5
                backdrop-blur-xl
                flex
                items-center
                justify-center
                text-white
                hover:bg-cyan-500
                hover:border-cyan-400
                hover:scale-110
                hover:shadow-[0_0_30px_rgba(34,211,238,0.7)]
                transition-all
                duration-300
              "
            >
              <GitBranch
                size={24}
                className="
                  group-hover:rotate-12
                  transition-all
                  duration-300
                "
              />
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/karthik-p-55986a385/"
              target="_blank"
              rel="noreferrer"
              className="
                group
                w-14
                h-14
                rounded-full
                border
                border-white/10
                bg-white/5
                backdrop-blur-xl
                flex
                items-center
                justify-center
                text-white
                hover:bg-cyan-500
                hover:border-cyan-400
                hover:scale-110
                hover:shadow-[0_0_30px_rgba(34,211,238,0.7)]
                transition-all
                duration-300
              "
            >
              <BadgeCheck
                size={24}
                className="
                  group-hover:rotate-12
                  transition-all
                  duration-300
                "
              />
            </a>

            {/* Scroll To Top */}
            <a
              href="#home"
              className="
                group
                w-14
                h-14
                rounded-full
                border
                border-cyan-400/20
                bg-cyan-500/10
                backdrop-blur-xl
                flex
                items-center
                justify-center
                text-cyan-300
                hover:bg-cyan-400
                hover:text-black
                hover:scale-110
                hover:shadow-[0_0_30px_rgba(34,211,238,0.8)]
                transition-all
                duration-300
              "
            >
              <ArrowUp
                size={24}
                className="
                  group-hover:-translate-y-1
                  transition-all
                "
              />
            </a>
          </div>
        </div>

        {/* Bottom Section */}
        <div
          className="
            flex
            flex-col
            md:flex-row
            items-center
            justify-between
            gap-5
            pt-8
          "
        >
          {/* Copyright */}
          <p
            className="
              text-gray-400
              text-sm
              text-center
              hover:text-white
              transition
              duration-300
            "
          >
            © {currentDate.getFullYear()}{" "}

            <span className="text-white font-semibold">
              Karthik P
            </span>

            {" "} | All Rights Reserved.
          </p>

          {/* Made With */}
          <div
            className="
              flex
              items-center
              gap-2
              text-gray-400
              text-sm
              hover:text-white
              transition-all
              duration-300
            "
          >
            Made with

            <Heart
              size={16}
              className="
                text-red-500
                animate-pulse
              "
            />

            using React & Tailwind CSS
          </div>
        </div>

        {/* Bottom Glow Line */}
        <div
          className="
            mt-10
            h-[1px]
            w-full
            bg-gradient-to-r
            from-transparent
            via-cyan-400/50
            to-transparent
          "
        />
=======
import React from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Heart,
  ArrowUp,
  Sparkles,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useTheme } from "../context/ThemeContext";

function Footer() {
  const { isDark } = useTheme();
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#experience" },
    { name: "Education", href: "#education" },
    { name: "Projects", href: "#projects" },
    { name: "Certifications", href: "#certifications" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <footer className={`relative border-t pt-16 pb-12 overflow-hidden text-xs sm:text-sm ${
      isDark
        ? "bg-[#02050c] border-slate-800/80 text-slate-400"
        : "bg-slate-50 border-slate-200 text-slate-600"
    }`}>
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-24 bg-cyan-500/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 lg:px-16 relative z-10">
        <div className={`grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b items-center ${
          isDark ? "border-slate-800/80" : "border-slate-200"
        }`}>
          
          {/* Brand & Bio (6 cols) */}
          <div className="md:col-span-6 flex flex-col items-start">
            <a href="#home" className="flex items-center gap-2.5 mb-3 group">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 p-[1px]">
                <div className={`w-full h-full rounded-[11px] flex items-center justify-center ${
                  isDark ? "bg-slate-950" : "bg-white"
                }`}>
                  <span className="text-xs font-black text-cyan-500">KP</span>
                </div>
              </div>
              <span className={`text-lg font-bold tracking-tight transition-colors ${
                isDark ? "text-white group-hover:text-cyan-300" : "text-slate-900 group-hover:text-cyan-600"
              }`}>
                Karthik<span className="text-cyan-500">.dev</span>
              </span>
            </a>

            <p className={`text-xs sm:text-sm max-w-md leading-relaxed mb-4 ${
              isDark ? "text-slate-400" : "text-slate-600"
            }`}>
              Full Stack MERN Developer & AI Engineering Enthusiast. Building scalable, high-impact web and software solutions.
            </p>

            <div className="flex items-center gap-3">
              <motion.a
                href="https://github.com/pandikarthi567-commits"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                whileHover={{ scale: 1.15, rotate: 6 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
                className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-colors shadow-sm ${
                  isDark
                    ? "bg-slate-900 border-slate-800 text-slate-400 hover:text-cyan-300 hover:border-cyan-500/50 hover:bg-slate-800"
                    : "bg-white border-slate-200 text-slate-600 hover:text-cyan-600 hover:border-cyan-400 shadow-sm"
                }`}
              >
                <FaGithub size={16} />
              </motion.a>
              <motion.a
                href="https://www.linkedin.com/in/karthik-p-55986a385/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                whileHover={{ scale: 1.15, rotate: -6 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
                className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-colors shadow-sm ${
                  isDark
                    ? "bg-slate-900 border-slate-800 text-slate-400 hover:text-indigo-300 hover:border-indigo-500/50 hover:bg-slate-800"
                    : "bg-white border-slate-200 text-slate-600 hover:text-indigo-600 hover:border-indigo-400 shadow-sm"
                }`}
              >
                <FaLinkedin size={16} />
              </motion.a>
              <motion.a
                href="mailto:pandikarthi567@gmail.com"
                aria-label="Email"
                whileHover={{ scale: 1.15, rotate: 6 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
                className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-colors shadow-sm ${
                  isDark
                    ? "bg-slate-900 border-slate-800 text-slate-400 hover:text-cyan-300 hover:border-cyan-500/50 hover:bg-slate-800"
                    : "bg-white border-slate-200 text-slate-600 hover:text-cyan-600 hover:border-cyan-400 shadow-sm"
                }`}
              >
                <Mail size={16} />
              </motion.a>
            </div>
          </div>

          {/* Quick Navigation (6 cols) */}
          <div className="md:col-span-6 flex flex-col md:items-end">
            <div className="flex flex-wrap gap-x-6 gap-y-2.5 md:justify-end mb-6">
              {navLinks.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  whileHover={{ y: -2 }}
                  className={`text-xs font-medium transition-colors ${
                    isDark ? "text-slate-400 hover:text-cyan-300" : "text-slate-600 hover:text-cyan-600"
                  }`}
                >
                  {link.name}
                </motion.a>
              ))}
            </div>

            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.06, y: -3 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className={`group inline-flex items-center gap-2 px-5 py-2.5 rounded-full border text-xs font-bold transition-all shadow-md cursor-pointer ${
                isDark
                  ? "bg-slate-900 hover:bg-slate-800 border-slate-800 hover:border-cyan-500/50 text-slate-300 hover:text-cyan-300 hover:shadow-[0_0_20px_rgba(6,182,212,0.25)]"
                  : "bg-white hover:bg-slate-50 border-slate-200 hover:border-cyan-400 text-slate-700 hover:text-cyan-700 shadow-sm hover:shadow-md"
              }`}
            >
              <span>Back to Top</span>
              <ArrowUp size={15} className="text-cyan-500 transition-transform duration-300 group-hover:-translate-y-1" />
            </motion.button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className={`pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs ${
          isDark ? "text-slate-500" : "text-slate-500"
        }`}>
          <p>© {currentYear} Karthik P. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            <span>Engineered with React, Tailwind CSS & Framer Motion</span>
          </p>
        </div>
>>>>>>> a0deadb (feat: initialize project structure with core components, theme context, and asset files)
      </div>
    </footer>
  );
}

export default Footer;