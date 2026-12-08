import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Terminal } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { SIDE_PROJECTS } from "../data/portfolioData";
import { useTheme } from "../context/ThemeContext";
import Tilt3DCard from "./Tilt3DCard";

export default function SideProjects() {
  const { isDark } = useTheme();
  const [filter, setFilter] = useState("all");

  const filtered =
    filter === "all"
      ? SIDE_PROJECTS
      : SIDE_PROJECTS.filter((p) => p.category === filter);

  return (
    <section
      id="projects"
      className={`relative py-24 sm:py-32 px-5 sm:px-8 lg:px-14 transition-colors duration-500 ${
        isDark ? "bg-transparent text-zinc-100" : "bg-transparent text-zinc-900"
      }`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header + Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-amber-400 mb-3">
              SIDE PROJECTS
            </p>
            <h2 className="font-serif-editorial text-4xl sm:text-5xl md:text-6xl leading-tight">
              Things I build{" "}
              <span className="italic text-amber-400">after hours.</span>
            </h2>
          </motion.div>

          <div className="flex items-center gap-2">
            {[
              { id: "all", label: "All" },
              { id: "ml", label: "AI & ML" },
              { id: "web", label: "Web Apps" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-mono border cursor-pointer transition ${
                  filter === tab.id
                    ? "bg-amber-400 text-zinc-950 border-amber-400 font-semibold"
                    : isDark
                    ? "bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white"
                    : "bg-white border-zinc-300 text-zinc-600 hover:text-zinc-900"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Cards Grid with 3D Tilt */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((proj, idx) => (
            <motion.div
              key={proj.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <Tilt3DCard
                maxTilt={9}
                className={`h-full rounded-3xl border overflow-hidden flex flex-col justify-between transition-all ${
                  isDark
                    ? "bg-[#111319] border-zinc-800/90 hover:border-amber-400/40 shadow-xl"
                    : "bg-white border-stone-200 hover:border-amber-500/50 shadow-lg"
                }`}
              >
              <div>
                {/* Top Interactive Terminal / Preview */}
                <div className="relative h-44 overflow-hidden bg-[#0a0c12] border-b border-zinc-800/80">
                  <img
                    src={proj.image}
                    alt={proj.name}
                    className="w-full h-full object-cover object-top opacity-45"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d13] via-[#0b0d13]/75 to-transparent p-4 flex flex-col justify-end">
                    <div className="rounded-xl bg-black/75 backdrop-blur-md border border-zinc-700/70 p-3 font-mono text-[10px] space-y-1.5">
                      <div className="flex items-center gap-1.5 text-zinc-400 mb-1">
                        <Terminal size={11} className="text-amber-400" />
                        <span>live-preview</span>
                      </div>
                      {proj.terminalLines.map((line, i) => (
                        <div key={i}>
                          <p className="text-sky-300 truncate">$ {line.prompt}</p>
                          <p className="text-emerald-400 truncate">→ {line.output}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Body */}
                <div className="p-6">
                  <div className="flex items-center justify-between text-[11px] font-mono text-amber-400 mb-2">
                    <span>{proj.badge}</span>
                    <span className="text-zinc-500">{proj.period}</span>
                  </div>
                  <h3 className="font-serif-editorial text-2xl mb-2">
                    {proj.name}
                  </h3>
                  <p
                    className={`text-xs sm:text-sm leading-relaxed mb-4 ${
                      isDark ? "text-zinc-400" : "text-zinc-600"
                    }`}
                  >
                    {proj.summary}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {proj.stack.map((tech) => (
                      <span
                        key={tech}
                        className={`px-2 py-0.5 rounded text-[10px] font-mono border ${
                          isDark
                            ? "bg-zinc-900 border-zinc-800 text-zinc-400"
                            : "bg-stone-100 border-stone-200 text-stone-700"
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer Links */}
              <div className="px-6 pb-5 pt-2 flex items-center justify-between border-t border-zinc-800/40">
                <a
                  href={proj.github}
                  target="_blank"
                  rel="noreferrer"
                  className={`text-xs font-mono inline-flex items-center gap-1.5 hover:text-amber-400 transition ${
                    isDark ? "text-zinc-300" : "text-zinc-700"
                  }`}
                >
                  <FaGithub size={14} /> GitHub
                </a>
                {proj.live && proj.live !== "#" ? (
                  <a
                    href={proj.live}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-mono inline-flex items-center gap-1 text-amber-400 hover:underline"
                  >
                    Open App <ExternalLink size={12} />
                  </a>
                ) : (
                  <span className="text-[11px] font-mono text-zinc-500">
                    Local / CV Stream
                  </span>
                )}
              </div>
              </Tilt3DCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
