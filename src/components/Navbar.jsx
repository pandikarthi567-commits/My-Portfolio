import React, { useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
} from "framer-motion";

import { Menu, X } from "lucide-react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Scroll Progress
  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const navItems = [
    "Home",
    "About",
    "Skills",
    "Experience",
    "Projects",
    "Contact",
  ];

  // Scroll Detection
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = document.querySelectorAll("section");

      sections.forEach((section) => {
        const top = section.offsetTop - 120;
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

  // Prevent Body Scroll When Mobile Menu Opens
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isOpen]);

  return (
    <>
      {/* ================================= */}
      {/* HEADER */}
      {/* ================================= */}

      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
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
                ? "bg-[#070B1A]/85 border-cyan-400/10 backdrop-blur-xl shadow-[0_8px_40px_rgba(0,0,0,0.45)]"
                : "bg-[#070B1A]/50 border-white/5 backdrop-blur-md"
            }
          `}
        >
          {/* Gradient Glow */}
          <div
            className="
              absolute
              inset-0
              opacity-30
              bg-gradient-to-r
              from-cyan-500/10
              via-blue-500/5
              to-purple-500/10
            "
          />

          {/* NAVBAR */}
          <nav
            className="
              relative
              z-10
              flex
              items-center
              justify-between
              px-5
              sm:px-6
              md:px-10
              h-[72px]
            "
          >
            {/* ================================= */}
            {/* LOGO */}
            {/* ================================= */}

            <motion.a
              href="#home"
              whileHover={{ scale: 1.04 }}
              className="flex items-center"
            >
              <h1
                className="
                  text-2xl
                  sm:text-3xl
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

            {/* ================================= */}
            {/* DESKTOP MENU */}
            {/* ================================= */}

            <ul
              className="
                hidden
                md:flex
                items-center
                gap-2
              "
            >
              {navItems.map((item) => {
                const sectionId = item.toLowerCase();

                return (
                  <li key={item}>
                    <a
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
                      {/* Active Background */}
                      {activeSection === sectionId && (
                        <motion.span
                          layoutId="activeNav"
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

                      {item}
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* ================================= */}
            {/* MOBILE MENU BUTTON */}
            {/* ================================= */}

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="
                md:hidden
                relative
                z-[60]
                flex
                items-center
                justify-center
                w-11
                h-11
                rounded-full
                border
                border-cyan-400/20
                bg-white/5
                backdrop-blur-lg
                text-white
              "
            >
              {isOpen ? (
                <X size={24} />
              ) : (
                <Menu size={24} />
              )}
            </button>
          </nav>

          {/* ================================= */}
          {/* SCROLL PROGRESS */}
          {/* ================================= */}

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
              via-sky-500
              to-purple-500
            "
            style={{ scaleX }}
          />
        </div>
      </motion.header>

      {/* ================================= */}
      {/* MOBILE MENU FIXED */}
      {/* ================================= */}

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Background Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="
                fixed
                inset-0
                z-40
                bg-black/60
                backdrop-blur-sm
                md:hidden
              "
            />

            {/* Mobile Drawer */}
            <motion.div
              initial={{
                x: "100%",
              }}
              animate={{
                x: 0,
              }}
              exit={{
                x: "100%",
              }}
              transition={{
                type: "spring",
                damping: 30,
                stiffness: 250,
              }}
              className="
                fixed
                top-0
                right-0
                h-screen
                w-[80%]
                max-w-[320px]
                z-50
                md:hidden

                bg-[#070B1A]
                border-l
                border-cyan-400/10

                backdrop-blur-2xl
                shadow-[-10px_0_40px_rgba(0,0,0,0.5)]
              "
            >
              {/* Top */}
              <div
                className="
                  flex
                  items-center
                  justify-between
                  px-6
                  h-[72px]
                  border-b
                  border-white/10
                "
              >
                <h2
                  className="
                    text-xl
                    font-bold
                    bg-gradient-to-r
                    from-cyan-400
                    to-purple-500
                    bg-clip-text
                    text-transparent
                  "
                >
                  Menu
                </h2>

                <button
                  onClick={() => setIsOpen(false)}
                  className="
                    text-white
                  "
                >
                  <X size={26} />
                </button>
              </div>

              {/* Links */}
              <ul
                className="
                  flex
                  flex-col
                  p-6
                  gap-5
                "
              >
                {navItems.map((item) => {
                  const sectionId = item.toLowerCase();

                  return (
                    <li key={item}>
                      <a
                        href={`#${sectionId}`}
                        onClick={() => setIsOpen(false)}
                        className={`
                          block
                          w-full
                          px-5
                          py-4
                          rounded-2xl
                          text-lg
                          font-medium
                          transition-all
                          duration-300

                          ${
                            activeSection === sectionId
                              ? "bg-cyan-400/10 text-cyan-300 border border-cyan-400/20"
                              : "text-white hover:bg-white/5"
                          }
                        `}
                      >
                        {item}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
