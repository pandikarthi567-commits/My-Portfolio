import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, BookOpen, ChevronLeft, ChevronRight } from "lucide-react";
import { SKILL_NOTEBOOK_PAGES, PROFILE } from "../../data/portfolioData";

export default function SkillsNotebookModal({ isOpen, onClose }) {
  const [isOpened, setIsOpened] = useState(false);
  const [spreadIndex, setSpreadIndex] = useState(0); // 0 = pages 0&1, 1 = pages 2&3

  if (!isOpen) return null;

  const leftPage = SKILL_NOTEBOOK_PAGES[spreadIndex * 2];
  const rightPage = SKILL_NOTEBOOK_PAGES[spreadIndex * 2 + 1];

  const handleClose = () => {
    setIsOpened(false);
    setSpreadIndex(0);
    onClose();
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={handleClose}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
      >
        <motion.div
          initial={{ scale: 0.85, opacity: 0, y: 24 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.85, opacity: 0, y: 24 }}
          transition={{ type: "spring", stiffness: 260, damping: 24 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-4xl flex flex-col items-center"
        >
          {/* Close button */}
          <button
            onClick={handleClose}
            aria-label="Close notebook"
            className="absolute -top-11 right-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-900/90 border border-zinc-700 text-zinc-300 hover:text-white text-xs font-mono cursor-pointer transition"
          >
            <X size={14} /> Close
          </button>

          {!isOpened ? (
            /* CLOSED LEATHER COVER */
            <motion.div
              whileHover={{ scale: 1.02, rotateY: -6 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setIsOpened(true)}
              className="cursor-pointer w-72 sm:w-80 h-[420px] rounded-r-2xl rounded-l-md bg-gradient-to-br from-[#5c1624] via-[#450e19] to-[#2a070e] border border-amber-500/30 shadow-[0_30px_80px_rgba(0,0,0,0.85)] p-7 flex flex-col justify-between relative overflow-hidden"
            >
              {/* Spine highlight */}
              <div className="absolute left-0 top-0 bottom-0 w-4 bg-gradient-to-r from-black/50 to-transparent" />
              <div className="absolute inset-3 border border-amber-400/25 rounded-r-xl rounded-l-sm pointer-events-none" />

              <div className="text-center pt-6">
                <p className="text-[10px] tracking-[0.28em] uppercase text-amber-300/70 font-mono">
                  Engineering Fieldbook
                </p>
                <div className="w-10 h-px bg-amber-400/40 mx-auto my-3" />
              </div>

              <div className="text-center">
                <p className="font-script text-4xl text-amber-200 mb-2">
                  {PROFILE.signature}
                </p>
                <h3 className="font-serif-editorial text-2xl text-amber-100 tracking-wide">
                  Technical Skills
                </h3>
                <p className="text-xs text-amber-200/60 mt-1 font-mono">
                  2023 – 2026 Edition
                </p>
              </div>

              <div className="text-center pb-2">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-200 text-xs font-medium">
                  <BookOpen size={14} /> Click to open notebook
                </span>
              </div>
            </motion.div>
          ) : (
            /* OPEN TWO-PAGE SPREAD */
            <motion.div
              initial={{ rotateX: 12, scale: 0.92, opacity: 0 }}
              animate={{ rotateX: 0, scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 220, damping: 22 }}
              className="w-full rounded-2xl bg-[#2a070e] p-2 sm:p-3 shadow-[0_35px_90px_rgba(0,0,0,0.9)] border border-amber-500/25"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 rounded-xl overflow-hidden bg-[#faf6ee] text-zinc-900 relative shadow-inner">
                {/* Center spine shadow on desktop */}
                <div className="hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-8 bg-gradient-to-r from-black/5 via-black/15 to-black/5 pointer-events-none z-10" />

                {[leftPage, rightPage].map((page, idx) => (
                  <div
                    key={page.pageTitle}
                    className={`p-6 sm:p-8 min-h-[380px] flex flex-col justify-between ${
                      idx === 0 ? "border-b md:border-b-0 md:border-r border-stone-300/70" : ""
                    }`}
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(transparent, transparent 27px, rgba(180,170,155,0.22) 28px)",
                    }}
                  >
                    <div>
                      <div className="flex items-baseline justify-between border-b-2 border-stone-800/15 pb-2 mb-5">
                        <div>
                          <h4 className="font-serif-editorial text-2xl sm:text-3xl text-stone-900 leading-none">
                            {page.pageTitle}
                          </h4>
                          <p className="text-xs text-stone-500 font-mono mt-1">
                            {page.subtitle}
                          </p>
                        </div>
                        <span className="text-xs font-mono text-stone-400">
                          p. {spreadIndex * 2 + idx + 1}
                        </span>
                      </div>

                      <div className="space-y-4">
                        {page.items.map((skill, i) => (
                          <motion.div
                            key={skill.name}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.06 }}
                          >
                            <div className="flex items-center justify-between text-xs sm:text-sm mb-1">
                              <span className="font-semibold text-stone-800">
                                {skill.name}
                              </span>
                              <span className="font-mono text-[11px] text-stone-500">
                                {skill.tag}
                              </span>
                            </div>
                            <div className="h-1.5 w-full rounded-full bg-stone-200 overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${skill.level}%` }}
                                transition={{ duration: 0.7, delay: 0.1 + i * 0.06 }}
                                className="h-full rounded-full bg-gradient-to-r from-amber-600 to-rose-700"
                              />
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-5 flex items-center justify-between text-[11px] font-mono text-stone-400">
                      <span>{PROFILE.name} · Skills Index</span>
                      <span>{spreadIndex === 0 ? "Core Stack" : "AI & Tooling"}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Page turn controls */}
              <div className="flex items-center justify-between px-3 pt-3 pb-1 text-amber-100/80 text-xs font-mono">
                <button
                  onClick={() => setSpreadIndex((prev) => Math.max(0, prev - 1))}
                  disabled={spreadIndex === 0}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed transition"
                >
                  <ChevronLeft size={14} /> Prev Spread
                </button>
                <span>
                  Spread {spreadIndex + 1} of {Math.ceil(SKILL_NOTEBOOK_PAGES.length / 2)}
                </span>
                <button
                  onClick={() =>
                    setSpreadIndex((prev) =>
                      Math.min(Math.ceil(SKILL_NOTEBOOK_PAGES.length / 2) - 1, prev + 1)
                    )
                  }
                  disabled={spreadIndex >= Math.ceil(SKILL_NOTEBOOK_PAGES.length / 2) - 1}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed transition"
                >
                  Next Spread <ChevronRight size={14} />
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
