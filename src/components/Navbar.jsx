import React, { useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  Menu,
  X,
  Home,
  User,
  Code2,
  Briefcase,
  GraduationCap,
  FolderKanban,
  Award,
  Mail,
  Sun,
  Moon,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";

function Navbar() {
  const { isDark, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const navItems = [
    { name: "Home", href: "#home", icon: <Home size={15} /> },
    { name: "About", href: "#about", icon: <User size={15} /> },
    { name: "Skills", href: "#skills", icon: <Code2 size={15} /> },
    { name: "Experience", href: "#experience", icon: <Briefcase size={15} /> },
    { name: "Education", href: "#education", icon: <GraduationCap size={15} /> },
    { name: "Projects", href: "#projects", icon: <FolderKanban size={15} /> },
    { name: "Certifications", href: "#certifications", icon: <Award size={15} /> },
    { name: "Contact", href: "#contact", icon: <Mail size={15} /> },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = navItems.map((item) => item.name.toLowerCase());
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? isDark
              ? "bg-[#030712]/85 backdrop-blur-xl border-b border-cyan-500/20 shadow-lg shadow-cyan-950/20"
              : "bg-white/85 backdrop-blur-xl border-b border-slate-200 shadow-md"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 lg:px-16 h-20 flex items-center justify-between">
          
          {/* LOGO */}
          <a
            href="#home"
            className="flex items-center gap-2.5 group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 p-[1.5px] shadow-lg shadow-cyan-500/20 group-hover:shadow-cyan-500/40 transition-all">
              <div className={`w-full h-full rounded-[10px] flex items-center justify-center transition-colors ${
                isDark ? "bg-slate-950" : "bg-white"
              }`}>
                <span className="font-extrabold text-sm bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent">
                  KP
                </span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className={`font-bold text-base sm:text-lg tracking-tight transition-colors ${
                isDark ? "text-white group-hover:text-cyan-300" : "text-slate-900 group-hover:text-cyan-600"
              }`}>
                Karthik<span className="text-cyan-500">.Developer</span>
              </span>
              <span className={`text-[10px] font-mono leading-none ${
                isDark ? "text-slate-400" : "text-slate-500"
              }`}>
                Full Stack Engineer
              </span>
            </div>
          </a>

          {/* DESKTOP NAV LINKS */}
          <nav className={`hidden lg:flex items-center gap-1 px-3 py-1.5 rounded-full border backdrop-blur-xl shadow-lg transition-all ${
            isDark
              ? "bg-[#0b0f19]/80 border-slate-800/80 shadow-cyan-950/20"
              : "bg-white/80 border-slate-200/90 shadow-slate-200/50"
          }`}>
            {navItems.map((item) => {
              const sectionId = item.name.toLowerCase();
              const isActive = activeSection === sectionId;

              return (
                <a
                  key={item.name}
                  href={item.href}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-300 flex items-center gap-1.5 ${
                    isActive
                      ? isDark
                        ? "text-cyan-300 font-semibold"
                        : "text-cyan-700 font-bold"
                      : isDark
                      ? "text-slate-300 hover:text-white hover:bg-slate-800/40"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/60"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavBackground"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className={`absolute inset-0 rounded-full border -z-10 ${
                        isDark
                          ? "bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 border-cyan-400/40 shadow-[0_0_15px_rgba(34,211,238,0.25)]"
                          : "bg-cyan-50 border-cyan-200 shadow-sm"
                      }`}
                    />
                  )}
                  <span>{item.name}</span>
                </a>
              );
            })}
          </nav>

          {/* THEME TOGGLE & MOBILE MENU BUTTON */}
          <div className="flex items-center gap-3">
            {/* Dark / Light Theme Toggle Button */}
            <motion.button
              onClick={toggleTheme}
              whileHover={{ scale: 1.1, rotate: 15 }}
              whileTap={{ scale: 0.9, rotate: -15 }}
              aria-label="Toggle Dark and Light Mode"
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
              className={`relative flex items-center justify-center w-10 h-10 rounded-xl border transition-all duration-300 shadow-md cursor-pointer ${
                isDark
                  ? "bg-slate-900/90 border-slate-700/80 text-amber-400 hover:border-amber-400/60 hover:shadow-[0_0_20px_rgba(251,191,36,0.35)]"
                  : "bg-white/90 border-slate-300 text-indigo-600 hover:border-indigo-500 hover:shadow-[0_0_20px_rgba(99,102,241,0.35)]"
              }`}
            >
              <AnimatePresence mode="wait" initial={false}>
                {isDark ? (
                  <motion.div
                    key="sun"
                    initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 90, scale: 0.6 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Sun size={18} className="text-amber-400" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="moon"
                    initial={{ opacity: 0, rotate: 90, scale: 0.6 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: -90, scale: 0.6 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Moon size={18} className="text-indigo-600" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle Navigation Menu"
              className={`lg:hidden flex items-center justify-center w-10 h-10 rounded-xl border transition-colors cursor-pointer ${
                isDark
                  ? "border-slate-700/60 bg-slate-900/80 text-slate-200 hover:text-white hover:border-cyan-400/50"
                  : "border-slate-200 bg-white text-slate-700 hover:text-slate-900 hover:border-cyan-500 shadow-sm"
              }`}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

        </div>

        {/* SCROLL PROGRESS BAR */}
        <motion.div
          className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500"
          style={{ scaleX }}
        />
      </motion.header>

      {/* MOBILE MENU OVERLAY */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
            />

            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="fixed top-24 left-4 right-4 z-50 lg:hidden max-w-md mx-auto"
            >
              <div className={`border rounded-2xl p-5 shadow-2xl backdrop-blur-2xl ${
                isDark
                  ? "bg-[#0b0f19] border-cyan-500/30"
                  : "bg-white border-slate-200 shadow-xl"
              }`}>
                <div className="flex flex-col gap-1.5">
                  {navItems.map((item) => {
                    const sectionId = item.name.toLowerCase();
                    const isActive = activeSection === sectionId;

                    return (
                      <a
                        key={item.name}
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                          isActive
                            ? isDark
                              ? "bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 text-cyan-300 border border-cyan-400/30"
                              : "bg-cyan-50 text-cyan-700 border border-cyan-200 font-semibold"
                            : isDark
                            ? "text-slate-300 hover:bg-slate-800/60 hover:text-white"
                            : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                        }`}
                      >
                        <span className="text-cyan-500">{item.icon}</span>
                        <span>{item.name}</span>
                      </a>
                    );
                  })}

                  <div className={`pt-3 mt-2 border-t flex items-center justify-between px-2 ${
                    isDark ? "border-slate-800" : "border-slate-100"
                  }`}>
                    <span className={`text-xs font-mono ${isDark ? "text-slate-400" : "text-slate-500"}`}>Theme Mode</span>
                    <button
                      onClick={toggleTheme}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                        isDark
                          ? "bg-slate-900 border-slate-700 text-white"
                          : "bg-slate-50 border-slate-200 text-slate-800"
                      }`}
                    >
                      {isDark ? (
                        <>
                          <Sun size={14} className="text-amber-400" />
                          <span>Light Mode</span>
                        </>
                      ) : (
                        <>
                          <Moon size={14} className="text-indigo-600" />
                          <span>Dark Mode</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
