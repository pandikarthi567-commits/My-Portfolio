import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon, FileText } from "lucide-react";
import { PROFILE } from "../data/portfolioData";
import { useTheme } from "../context/ThemeContext";
import ResumeModal from "./modals/ResumeModal";

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "Work", href: "#work" },
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const { isDark, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 backdrop-blur-md border-b ${
          isDark
            ? "bg-[#090a0d]/80 border-zinc-800/60 text-zinc-100"
            : "bg-[#f8f7f4]/85 border-stone-200 text-zinc-900"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-14 h-16 flex items-center justify-between">
          {/* Handwritten Signature Brand */}
          <a
            href="#home"
            className="font-script text-2xl sm:text-3xl font-bold tracking-wide hover:text-amber-400 transition"
          >
            {PROFILE.signature}
          </a>

          {/* Right Controls */}
          <div className="flex items-center gap-2.5 relative">
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className={`p-2 rounded-full border cursor-pointer transition ${
                isDark
                  ? "bg-zinc-900 border-zinc-800 text-amber-300 hover:border-amber-400/50"
                  : "bg-white border-stone-300 text-zinc-700 hover:border-zinc-400"
              }`}
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <button
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle navigation menu"
              className={`p-2 rounded-full border cursor-pointer transition ${
                isDark
                  ? "bg-zinc-900 border-zinc-800 text-zinc-200 hover:border-amber-400/50"
                  : "bg-white border-stone-300 text-zinc-800 hover:border-zinc-400"
              }`}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>

            {/* Dropdown Navigation Drawer (matches video 00:06) */}
            <AnimatePresence>
              {menuOpen && (
                <motion.nav
                  initial={{ opacity: 0, y: -10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.96 }}
                  transition={{ duration: 0.18 }}
                  className={`absolute right-0 top-14 w-56 rounded-2xl border p-2.5 shadow-2xl ${
                    isDark
                      ? "bg-[#12141b] border-zinc-800 text-zinc-200"
                      : "bg-white border-stone-200 text-zinc-800"
                  }`}
                >
                  <div className="flex flex-col gap-1">
                    {NAV_ITEMS.map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className={`px-3.5 py-2 rounded-xl text-sm font-medium transition flex items-center justify-between ${
                          isDark
                            ? "hover:bg-zinc-800/80 hover:text-amber-300"
                            : "hover:bg-stone-100 hover:text-amber-700"
                        }`}
                      >
                        <span>{item.label}</span>
                        <span className="text-[10px] font-mono opacity-40">·</span>
                      </a>
                    ))}

                    <div className="my-1 border-t border-zinc-800/40" />

                    <button
                      onClick={() => {
                        setMenuOpen(false);
                        setResumeOpen(true);
                      }}
                      className="px-3.5 py-2 rounded-xl text-sm font-medium text-amber-400 hover:bg-amber-400/10 flex items-center gap-2 cursor-pointer transition text-left"
                    >
                      <FileText size={14} /> Résumé
                    </button>
                  </div>
                </motion.nav>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
