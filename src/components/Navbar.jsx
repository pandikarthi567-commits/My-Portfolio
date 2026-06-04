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
  FolderKanban,
  Mail,
} from "lucide-react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // ====================================
  // SCROLL PROGRESS
  // ====================================

  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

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

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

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

                return (
                  <li key={item.name}>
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
                    </a>
                  </li>
                );
              })}
            </ul>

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

            {/* Circle Menu */}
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
              <div
                className="
                  relative
                  w-[320px]
                  h-[320px]
                  rounded-full

                  bg-[#070B1A]/95
                  border
                  border-cyan-400/20

                  backdrop-blur-2xl

                  shadow-[0_0_60px_rgba(0,0,0,0.6)]
                "
              >
                {/* Inner Glow */}
                <div
                  className="
                    absolute
                    inset-0
                    rounded-full
                    bg-gradient-to-br
                    from-cyan-500/10
                    via-blue-500/5
                    to-purple-500/10
                  "
                />

                {/* Menu Items */}
                <div
                  className="
                    absolute
                    inset-0
                    flex
                    flex-col
                    items-center
                    justify-center
                    gap-3
                    p-6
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

                          ${
                            activeSection ===
                            sectionId
                              ? "bg-cyan-400/10 border border-cyan-400/20 text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.3)]"
                              : "text-white hover:bg-white/5"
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
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
