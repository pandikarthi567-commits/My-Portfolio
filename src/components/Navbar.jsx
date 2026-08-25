import React, { useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
} from "framer-motion";
<<<<<<< HEAD

=======
>>>>>>> a0deadb (feat: initialize project structure with core components, theme context, and asset files)
import {
  Menu,
  X,
  Home,
  User,
  Code2,
  Briefcase,
<<<<<<< HEAD
  FolderKanban,
  Mail,
} from "lucide-react";

function Navbar() {
=======
  GraduationCap,
  FolderKanban,
  Mail,
  Download,
  Sparkles,
  Sun,
  Moon,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import ResumePDF from "../assets/KARTHIK P RESUME.pdf";

function Navbar() {
  const { isDark, toggleTheme } = useTheme();
>>>>>>> a0deadb (feat: initialize project structure with core components, theme context, and asset files)
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

<<<<<<< HEAD
  // ====================================
  // SCROLL PROGRESS
  // ====================================

  const { scrollYProgress } = useScroll();

=======
  const { scrollYProgress } = useScroll();
>>>>>>> a0deadb (feat: initialize project structure with core components, theme context, and asset files)
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

<<<<<<< HEAD
  // ====================================
  // NAV ITEMS
  // ====================================

  const navItems = [
    {
      name: "Home",
      icon: <Home size={20} />,
    },

    {
      name: "About",
      icon: <User size={20} />,
    },

    {
      name: "Skills",
      icon: <Code2 size={20} />,
    },

    {
      name: "Experience",
      icon: <Briefcase size={20} />,
    },

    {
      name: "Projects",
      icon: <FolderKanban size={20} />,
    },

    {
      name: "Contact",
      icon: <Mail size={20} />,
    },
  ];

  // ====================================
  // ACTIVE SECTION
  // ====================================

=======
  const navItems = [
    { name: "Home", href: "#home", icon: <Home size={18} /> },
    { name: "About", href: "#about", icon: <User size={18} /> },
    { name: "Skills", href: "#skills", icon: <Code2 size={18} /> },
    { name: "Experience", href: "#experience", icon: <Briefcase size={18} /> },
    { name: "Education", href: "#education", icon: <GraduationCap size={18} /> },
    { name: "Projects", href: "#projects", icon: <FolderKanban size={18} /> },
    { name: "Contact", href: "#contact", icon: <Mail size={18} /> },
  ];

>>>>>>> a0deadb (feat: initialize project structure with core components, theme context, and asset files)
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

<<<<<<< HEAD
      const sections = document.querySelectorAll("section");

      sections.forEach((section) => {
        const top = section.offsetTop - 150;
        const height = section.offsetHeight;
        const id = section.getAttribute("id");

        if (
          window.scrollY >= top &&
          window.scrollY < top + height
        ) {
          setActiveSection(id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // ====================================
  // DISABLE BODY SCROLL
  // ====================================

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isOpen]);

  return (
    <>
      {/* ==================================== */}
      {/* NAVBAR */}
      {/* ==================================== */}

      <motion.header
        initial={{
          y: -100,
          opacity: 0,
        }}
        animate={{
          y: 0,
          opacity: 1,
        }}
        transition={{
          duration: 0.7,
        }}
        className="
          fixed
          top-3
          left-1/2
          -translate-x-1/2
          w-[95%]
          max-w-7xl
          z-50
        "
      >
        <div
          className={`
            relative
            overflow-hidden
            rounded-2xl
            border
            transition-all
            duration-500

            ${
              scrolled || isOpen
                ? "bg-[#050816]/90 border-cyan-400/10 backdrop-blur-2xl shadow-[0_10px_40px_rgba(0,0,0,0.5)]"
                : "bg-[#050816]/60 border-white/5 backdrop-blur-xl"
            }
          `}
        >
          {/* Glow Background */}
          <div
            className="
              absolute
              inset-0
              bg-gradient-to-r
              from-cyan-500/5
              via-blue-500/5
              to-purple-500/5
            "
          />

          {/* ==================================== */}
          {/* NAV CONTENT */}
          {/* ==================================== */}

          <nav
            className="
              relative
              z-10
              flex
              items-center
              justify-between
              h-[72px]
              px-5
              sm:px-6
              md:px-10
            "
          >
            {/* ==================================== */}
            {/* LOGO */}
            {/* ==================================== */}

            <motion.a
              href="#home"
              whileHover={{
                scale: 1.05,
              }}
              className="flex items-center"
            >
              <h1
                className="
                  text-[24px]
                  sm:text-[30px]
                  font-black
                  tracking-wide
                  bg-gradient-to-r
                  from-cyan-400
                  via-sky-400
                  to-purple-500
                  bg-clip-text
                  text-transparent
                "
              >
                Portfolio.
              </h1>
            </motion.a>

            {/* ==================================== */}
            {/* DESKTOP MENU */}
            {/* ==================================== */}

            <ul
              className="
                hidden
                md:flex
                items-center
                gap-2
              "
            >
              {navItems.map((item) => {
                const sectionId =
                  item.name.toLowerCase();
=======
      const sections = navItems.map((item) => item.name.toLowerCase());
      const scrollPosition = window.scrollY + 250;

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
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 sm:px-6 md:px-10 lg:px-16 ${
          scrolled
            ? isDark
              ? "py-3 bg-[#030712]/85 backdrop-blur-xl border-b border-slate-800/80 shadow-2xl shadow-cyan-950/20"
              : "py-3 bg-white/90 backdrop-blur-xl border-b border-slate-200 shadow-md shadow-slate-200/50"
            : "py-5 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* LOGO */}
          <a
            href="#home"
            className="group flex items-center gap-3 relative focus:outline-none"
          >
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 p-[1.5px] shadow-lg shadow-cyan-500/20 group-hover:shadow-cyan-500/40 transition-shadow">
              <div className={`w-full h-full rounded-[10px] flex items-center justify-center font-mono font-bold text-sm text-cyan-500 transition-colors ${
                isDark ? "bg-[#070b14] group-hover:text-white" : "bg-white group-hover:text-cyan-600"
              }`}>
                KP
              </div>
            </div>
            <div className="flex flex-col">
              <span className={`text-base font-extrabold tracking-tight transition-colors flex items-center gap-1.5 ${
                isDark ? "text-white group-hover:text-cyan-300" : "text-slate-900 group-hover:text-cyan-600"
              }`}>
                <span>Karthik.dev</span>
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              </span>
              <span className={`text-[10px] font-mono tracking-wider ${
                isDark ? "text-slate-400" : "text-slate-500"
              }`}>
                Full Stack Engineer
              </span>
            </div>
          </a>

          {/* DESKTOP NAV LINKS */}
          <nav className={`hidden lg:flex items-center gap-1 border rounded-full px-3 py-1.5 backdrop-blur-2xl transition-colors ${
            isDark
              ? "bg-[#0b0f19]/80 border-slate-800/90 shadow-xl shadow-black/40"
              : "bg-white/90 border-slate-200 shadow-lg shadow-slate-200/50"
          }`}>
            <ul className="flex items-center gap-1">
              {navItems.map((item) => {
                const sectionId = item.name.toLowerCase();
                const isActive = activeSection === sectionId;
>>>>>>> a0deadb (feat: initialize project structure with core components, theme context, and asset files)

                return (
                  <li key={item.name}>
                    <a
<<<<<<< HEAD
                      href={`#${sectionId}`}
                      className={`
                        relative
                        px-4
                        py-2
                        rounded-full
                        text-sm
                        lg:text-base
                        font-medium
                        transition-all
                        duration-300

                        ${
                          activeSection === sectionId
                            ? "text-cyan-300"
                            : "text-white hover:text-cyan-300"
                        }
                      `}
                    >
                      {/* Active Glow */}
                      {activeSection ===
                        sectionId && (
                        <motion.span
                          layoutId="desktopActive"
                          transition={{
                            type: "spring",
                            stiffness: 350,
                            damping: 30,
                          }}
                          className="
                            absolute
                            inset-0
                            rounded-full
                            bg-cyan-400/10
                            border
                            border-cyan-400/20
                            shadow-[0_0_20px_rgba(34,211,238,0.35)]
                            -z-10
                          "
                        />
                      )}

                      {item.name}
=======
                      href={item.href}
                      className={`relative px-4 py-2 rounded-full text-xs font-medium transition-all duration-300 flex items-center gap-1.5 ${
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
>>>>>>> a0deadb (feat: initialize project structure with core components, theme context, and asset files)
                    </a>
                  </li>
                );
              })}
            </ul>
<<<<<<< HEAD

            {/* ==================================== */}
            {/* MOBILE MENU BUTTON */}
            {/* ==================================== */}

            <button
              onClick={() =>
                setIsOpen(!isOpen)
              }
              className="
                md:hidden
                flex
                items-center
                justify-center
                w-11
                h-11
                rounded-full
                border
                border-cyan-400/20
                bg-white/5
                text-white
                backdrop-blur-xl
              "
            >
              {isOpen ? (
                <X size={24} />
              ) : (
                <Menu size={24} />
              )}
            </button>
          </nav>

          {/* ==================================== */}
          {/* SCROLL LINE */}
          {/* ==================================== */}

          <motion.div
            className="
              absolute
              bottom-0
              left-0
              h-[2px]
              w-full
              origin-left
              bg-gradient-to-r
              from-cyan-400
              via-blue-500
              to-purple-500
            "
            style={{ scaleX }}
          />
        </div>
      </motion.header>

      {/* ==================================== */}
{/* MOBILE CIRCLE MENU */}
{/* ==================================== */}

<AnimatePresence>
  {isOpen && (
    <>
      {/* Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setIsOpen(false)}
        className="
          fixed
          inset-0
          bg-black/70
          backdrop-blur-md
          z-40
          md:hidden
        "
      />

      {/* Menu Container */}
      <motion.div
        initial={{
          scale: 0,
          opacity: 0,
        }}
        animate={{
          scale: 1,
          opacity: 1,
        }}
        exit={{
          scale: 0,
          opacity: 0,
        }}
        transition={{
          duration: 0.35,
        }}
        className="
          fixed
          top-24
          left-1/2
          -translate-x-1/2
          z-50
          md:hidden
        "
      >
        {/* ==================================== */}
        {/* REMOVED BIG CIRCLE BACKGROUND */}
        {/* ==================================== */}

        <div
          className="
            flex
            flex-col
            items-center
            justify-center
            gap-3
            p-4
          "
        >
          {navItems.map((item) => {
            const sectionId =
              item.name.toLowerCase();

            return (
              <a
                key={item.name}
                href={`#${sectionId}`}
                onClick={() =>
                  setIsOpen(false)
                }
                className={`
                  flex
                  items-center
                  gap-3
                  w-[220px]
                  px-5
                  py-3
                  rounded-full
                  transition-all
                  duration-300
                  backdrop-blur-xl

                  ${
                    activeSection ===
                    sectionId
                      ? "bg-cyan-400/10 border border-cyan-400/20 text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.3)]"
                      : "bg-[#070B1A]/80 text-white hover:bg-white/5 border border-white/5"
                  }
                `}
              >
                {item.icon}

                <span
                  className="
                    text-[16px]
                    font-medium
                  "
                >
                  {item.name}
                </span>
              </a>
            );
          })}
        </div>
      </motion.div>
    </>
  )}
</AnimatePresence>
=======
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
>>>>>>> a0deadb (feat: initialize project structure with core components, theme context, and asset files)
    </>
  );
}

export default Navbar;
