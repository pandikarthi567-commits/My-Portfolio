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

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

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

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        duration: 0.8,
        ease: "easeOut",
      }}
      className="
        fixed
        top-4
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
          rounded-full
          transition-all
          duration-500
          overflow-hidden
          ${
            scrolled
              ? "bg-[#07021f]/80 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
              : "bg-transparent"
          }
        `}
      >
        <nav
          className={`
            flex
            items-center
            justify-between
            px-6
            md:px-10
            transition-all
            duration-500
            ${scrolled ? "h-17.5" : "h-22.5"}
          `}
        >
          {/* Logo */}
          <motion.a
            href="#home"
            whileHover={{ scale: 1.05 }}
            animate={{
              scale: scrolled ? 0.95 : 1,
            }}
            transition={{ duration: 0.3 }}
          >
            <h1
              className="
                text-2xl
                md:text-3xl
                font-bold
                bg-linear-to-r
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

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-2 lg:gap-2">
            {navItems.map((item) => {
              const sectionId = item.toLowerCase();

              return (
                <li key={item}>
                  <a
  href={`#${sectionId}`}
  className={`
    relative
    px-3
    py-2
    text-sm
    lg:text-base
    font-medium
    transition-all
    duration-300
    hover:text-cyan-400
    ${
      activeSection === sectionId
        ? "text-cyan-400"
        : "text-white"
    }
  `}
>
  {activeSection === sectionId && (
    <motion.span
      layoutId="activeBg"
      transition={{
        type: "spring",
        stiffness: 350,
        damping: 25,
      }}
      className="
        absolute
        inset-0
        rounded-full
        bg-cyan-300/10
        border
        border-cyan-400/30
        shadow-[0_0_20px_rgba(103,232,249,0.8)]
        -z-10
      "
    />
  )}

  {item}

  {activeSection === sectionId && (
    <motion.span
      layoutId="activeLine"
      className="
        absolute
        left-0
        -bottom-2
        w-full
        h-0.75
        bg-cyan-400
        rounded-full
        shadow-[0_0_10px_#22d3ee,0_0_20px_#22d3ee]
      "
    />
  )}
</a>
                </li>
              );
            })}
          </ul>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{
                opacity: 0,
                height: 0,
              }}
              animate={{
                opacity: 1,
                height: "auto",
              }}
              exit={{
                opacity: 0,
                height: 0,
              }}
              transition={{
                duration: 0.3,
              }}
              className="
                md:hidden
                bg-[#07021f]/95
                backdrop-blur-xl
                border-t
                border-white/10
                rounded-b-3xl
                overflow-hidden
              "
            >
              <ul className="flex flex-col p-6 gap-5">
                {navItems.map((item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase()}`}
                      onClick={() => setIsOpen(false)}
                      className="
                        text-white
                        hover:text-cyan-400
                        transition-colors
                        duration-300
                      "
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scroll Progress Bar */}
        <motion.div
          className="
            absolute
            bottom-0
            left-0
            h-0.75
            w-full
            origin-left
            bg-linear-to-r
            from-cyan-400
            via-sky-500
            to-purple-500
          "
          style={{ scaleX }}
        />
      </div>
    </motion.header>
  );
}

export default Navbar;