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
    <footer className={`relative z-10 border-t pt-16 pb-12 overflow-hidden text-xs sm:text-sm ${
      isDark
        ? "bg-[#02050c]/80 backdrop-blur-md border-slate-800/80 text-slate-400"
        : "bg-slate-50/80 backdrop-blur-md border-slate-200 text-slate-600"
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
      </div>
    </footer>
  );
}

export default Footer;