import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ExternalLink, X, Layers } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { FEATURED_WORK } from "../data/portfolioData";
import { useTheme } from "../context/ThemeContext";
import Tilt3DCard from "./Tilt3DCard";

export default function FeaturedWork() {
  const { isDark } = useTheme();
  const [activeIndex, setActiveIndex] = useState(0);
  const [detailProject, setDetailProject] = useState(null);

  const active = FEATURED_WORK[activeIndex];

  return (
    <section
      id="work"
      className={`relative py-24 sm:py-32 px-5 sm:px-8 lg:px-14 transition-colors duration-500 ${
        isDark ? "bg-[#090a0d]/35 backdrop-blur-[2px] text-zinc-100" : "bg-[#f8f7f4]/40 backdrop-blur-[2px] text-zinc-900"
      }`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-amber-400 mb-3">
            THE WORK
          </p>
          <h2 className="font-serif-editorial text-4xl sm:text-5xl md:text-6xl leading-tight max-w-2xl">
            Three problems I owned{" "}
            <span className="italic text-amber-400">end to end.</span>
          </h2>
        </motion.div>

        {/* Project Selector Pills */}
        <div className="flex flex-wrap gap-2.5 mb-8">
          {FEATURED_WORK.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.id}
                onClick={() => setActiveIndex(idx)}
                className={`px-4 py-2 rounded-full text-xs font-mono border cursor-pointer transition-all ${
                  isSelected
                    ? "bg-amber-400 text-zinc-950 border-amber-400 font-semibold shadow-md"
                    : isDark
                    ? "bg-zinc-900/70 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700"
                    : "bg-white border-zinc-300 text-zinc-600 hover:text-zinc-900"
                }`}
              >
                0{idx + 1} · {item.title.split("—")[0].trim()}
              </button>
            );
          })}
        </div>

        {/* Active Case Study Card with 3D Perspective Transition */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 20, rotateX: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, rotateX: -6, scale: 0.98 }}
            transition={{ duration: 0.38 }}
            className={`rounded-3xl border p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${
              isDark
                ? "bg-[#111319] border-zinc-800/90 shadow-[0_25px_70px_rgba(0,0,0,0.6)]"
                : "bg-white border-stone-200 shadow-xl"
            }`}
          >
            {/* Left: Narrative & Metrics */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-amber-400">
                    {active.eyebrow}
                  </span>
                  <span className="text-xs font-mono text-zinc-500">
                    · {active.period}
                  </span>
                </div>

                <h3 className="font-serif-editorial text-3xl sm:text-4xl mb-4 leading-snug">
                  {active.title}
                </h3>

                <p
                  className={`text-sm sm:text-base leading-relaxed mb-3 ${
                    isDark ? "text-zinc-300" : "text-zinc-700"
                  }`}
                >
                  <strong className="text-amber-400 font-mono text-xs uppercase mr-2">
                    Problem:
                  </strong>
                  {active.problem}
                </p>

                <p
                  className={`text-sm sm:text-base leading-relaxed mb-7 ${
                    isDark ? "text-zinc-400" : "text-zinc-600"
                  }`}
                >
                  <strong className="text-emerald-400 font-mono text-xs uppercase mr-2">
                    Built:
                  </strong>
                  {active.solution}
                </p>
              </div>

              {/* Big Metrics Row (matches video 00:22) */}
              <div className="grid grid-cols-2 gap-6 py-5 border-y border-zinc-800/70 mb-6">
                {active.metrics.map((m) => (
                  <div key={m.label}>
                    <p className="font-serif-editorial text-4xl sm:text-5xl text-amber-400 leading-none">
                      {m.value}
                    </p>
                    <p
                      className={`text-xs font-mono mt-1.5 ${
                        isDark ? "text-zinc-400" : "text-zinc-600"
                      }`}
                    >
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => setDetailProject(active)}
                  className={`px-5 py-2.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition ${
                    isDark
                      ? "bg-zinc-100 text-zinc-950 hover:bg-white"
                      : "bg-zinc-900 text-white hover:bg-zinc-800"
                  }`}
                >
                  View full details <ArrowUpRight size={14} />
                </button>
                {active.live && active.live !== "#" && (
                  <a
                    href={active.live}
                    target="_blank"
                    rel="noreferrer"
                    className={`px-4 py-2.5 rounded-full text-xs font-mono border inline-flex items-center gap-1.5 transition ${
                      isDark
                        ? "border-zinc-700 text-zinc-300 hover:border-amber-400 hover:text-amber-300"
                        : "border-zinc-300 text-zinc-700 hover:border-zinc-500"
                    }`}
                  >
                    Live Demo <ExternalLink size={13} />
                  </a>
                )}
                <a
                  href={active.github}
                  target="_blank"
                  rel="noreferrer"
                  className={`px-4 py-2.5 rounded-full text-xs font-mono border inline-flex items-center gap-1.5 transition ${
                    isDark
                      ? "border-zinc-700 text-zinc-300 hover:border-zinc-500"
                      : "border-zinc-300 text-zinc-700 hover:border-zinc-500"
                  }`}
                >
                  <FaGithub size={14} /> Source
                </a>
              </div>
            </div>

            {/* Right: 3D Tilting Project Preview Frame */}
            <div className="lg:col-span-5">
              <Tilt3DCard
                maxTilt={11}
                onClick={() => setDetailProject(active)}
                className="cursor-pointer group relative rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-950 shadow-2xl"
              >
                <img
                  src={active.image}
                  alt={active.title}
                  className="w-full h-64 sm:h-72 object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-1.5">
                  {active.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-md bg-black/70 backdrop-blur-md border border-white/10 text-[10px] font-mono text-zinc-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Tilt3DCard>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Full Details Modal */}
      <AnimatePresence>
        {detailProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDetailProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-2xl bg-[#12141a] border border-zinc-800 text-zinc-100 overflow-hidden shadow-2xl"
            >
              <div className="relative h-56 sm:h-64 bg-zinc-950">
                <img
                  src={detailProject.image}
                  alt={detailProject.title}
                  className="w-full h-full object-cover object-top"
                />
                <button
                  onClick={() => setDetailProject(null)}
                  className="absolute top-3 right-3 p-2 rounded-full bg-black/70 text-white hover:bg-black cursor-pointer"
                  aria-label="Close project details"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="p-6 sm:p-7">
                <span className="text-[11px] font-mono text-amber-400 uppercase tracking-widest">
                  {detailProject.eyebrow} · {detailProject.period}
                </span>
                <h3 className="font-serif-editorial text-3xl mt-1 mb-3">
                  {detailProject.title}
                </h3>
                <p className="text-sm text-zinc-300 leading-relaxed mb-4">
                  {detailProject.solution}
                </p>
                <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-400 mb-2">
                  <Layers size={13} /> Tech Stack
                </div>
                <div className="flex flex-wrap gap-2 mb-6">
                  {detailProject.stack.map((s) => (
                    <span
                      key={s}
                      className="px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-3">
                  {detailProject.live && detailProject.live !== "#" && (
                    <a
                      href={detailProject.live}
                      target="_blank"
                      rel="noreferrer"
                      className="px-5 py-2 rounded-full bg-amber-400 text-zinc-950 font-semibold text-xs inline-flex items-center gap-1.5"
                    >
                      Open Live App <ExternalLink size={13} />
                    </a>
                  )}
                  <a
                    href={detailProject.github}
                    target="_blank"
                    rel="noreferrer"
                    className="px-5 py-2 rounded-full bg-zinc-800 text-zinc-200 font-mono text-xs inline-flex items-center gap-1.5"
                  >
                    <FaGithub size={14} /> GitHub Repo
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
