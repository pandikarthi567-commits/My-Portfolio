import { JourneyLabels as labels, JOURNEY_MILESTONES } from "../../data/journeyData";
import { CERTIFICATIONS } from "../../data/certificationsData";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, CheckCircle2, X, ChevronLeft, ChevronRight } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import Tilt3DCard from "../cards/Tilt3DCard";

const NODE_POSITIONS = [
  { x: 60, y: 155 },
  { x: 185, y: 120 },
  { x: 315, y: 74 },
  { x: 440, y: 36 },
];

export default function Journey() {
  const { isDark } = useTheme();
  const [activeIdx, setActiveIdx] = useState(JOURNEY_MILESTONES.length - 1);
  const [previewCert, setPreviewCert] = useState(null);

  const current = JOURNEY_MILESTONES[activeIdx];

  return (
    <section
      id="journey"
      className={`relative py-24 sm:py-32 px-5 sm:px-8 lg:px-14 transition-colors duration-500 ${
        isDark ? "bg-[#090a0d]/35 backdrop-blur-[2px] text-zinc-100" : "bg-[#f8f7f4]/40 backdrop-blur-[2px] text-zinc-900"
      }`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-amber-400 mb-3">{labels.journeyHeading}</p>
          <h2 className="font-serif-editorial text-4xl sm:text-5xl md:text-6xl leading-tight">{labels.fromCuriosityTo}{" "}
            <span className="italic text-amber-400">{labels.code}</span>
          </h2>
        </motion.div>

        {/* Main Interactive Curve & Year Panel */}
        <div
          className={`rounded-3xl border p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-12 ${
            isDark
              ? "bg-[#111319] border-zinc-800/90 shadow-2xl"
              : "bg-white border-stone-200 shadow-xl"
          }`}
        >
          {/* Left: Huge Animated Year & Details */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.year}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-400 text-[11px] font-mono">
                    {current.type}
                  </span>
                </div>

                <div className="font-serif-editorial text-7xl sm:text-8xl text-amber-400 leading-none mb-3">
                  {current.year}
                </div>

                <h3 className="text-xl sm:text-2xl font-bold mb-1">
                  {current.role}
                </h3>
                <p
                  className={`text-xs font-mono mb-4 ${
                    isDark ? "text-zinc-400" : "text-zinc-500"
                  }`}
                >
                  {current.place}
                </p>

                <p
                  className={`text-sm sm:text-base leading-relaxed mb-5 ${
                    isDark ? "text-zinc-300" : "text-zinc-700"
                  }`}
                >
                  {current.summary}
                </p>

                <ul className="space-y-2">
                  {current.highlights.map((h) => (
                    <li
                      key={h}
                      className={`flex items-start gap-2 text-xs sm:text-sm ${
                        isDark ? "text-zinc-400" : "text-zinc-600"
                      }`}
                    >
                      <CheckCircle2
                        size={15}
                        className="text-amber-400 shrink-0 mt-0.5"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>

            {/* Year Stepper */}
            <div className="flex items-center gap-2 mt-7">
              <button
                onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
                disabled={activeIdx === 0}
                className="p-2 rounded-full border border-zinc-700/70 hover:border-amber-400 disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed transition"
                aria-label={labels.previousMilestone}
              >
                <ChevronLeft size={16} />
              </button>
              {JOURNEY_MILESTONES.map((m, idx) => (
                <button
                  key={m.year}
                  onClick={() => setActiveIdx(idx)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono cursor-pointer transition ${
                    idx === activeIdx
                      ? "bg-amber-400 text-zinc-950 font-semibold"
                      : isDark
                      ? "bg-zinc-900 text-zinc-400 hover:text-white"
                      : "bg-stone-100 text-stone-600 hover:text-stone-900"
                  }`}
                >
                  {m.year}
                </button>
              ))}
              <button
                onClick={() =>
                  setActiveIdx((i) =>
                    Math.min(JOURNEY_MILESTONES.length - 1, i + 1)
                  )
                }
                disabled={activeIdx === JOURNEY_MILESTONES.length - 1}
                className="p-2 rounded-full border border-zinc-700/70 hover:border-amber-400 disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed transition"
                aria-label={labels.nextMilestone}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* Right: 3D Tilted SVG Growth Curve */}
          <div className="lg:col-span-6">
            <Tilt3DCard
              maxTilt={8}
              className={`rounded-2xl border p-4 sm:p-6 ${
                isDark
                  ? "bg-[#0a0c11] border-zinc-800/80"
                  : "bg-stone-50 border-stone-200"
              }`}
            >
              <svg viewBox="0 0 500 200" className="w-full h-auto overflow-visible">
                {/* Subtle horizontal grid lines */}
                {[40, 80, 120, 160].map((y) => (
                  <line
                    key={y}
                    x1="20"
                    y1={y}
                    x2="480"
                    y2={y}
                    stroke={isDark ? "#1f2430" : "#e5e7eb"}
                    strokeDasharray="4 4"
                  />
                ))}

                {/* Smooth growth curve */}
                <motion.path
                  d="M 60 155 C 120 150, 130 125, 185 120 C 245 115, 255 82, 315 74 C 375 66, 395 42, 440 36"
                  fill="none"
                  stroke="url(#curveGrad)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                />

                <defs>
                  <linearGradient id="curveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#71717a" />
                    <stop offset="50%" stopColor="#f59e0b" />
                    <stop offset="100%" stopColor="#fbbf24" />
                  </linearGradient>
                </defs>

                {/* Interactive Milestone Nodes */}
                {JOURNEY_MILESTONES.map((m, idx) => {
                  const pos = NODE_POSITIONS[idx];
                  const isActive = idx === activeIdx;
                  return (
                    <g
                      key={m.year}
                      onClick={() => setActiveIdx(idx)}
                      className="cursor-pointer"
                    >
                      {isActive && (
                        <motion.circle
                          cx={pos.x}
                          cy={pos.y}
                          r={16}
                          fill="#fbbf24"
                          opacity={0.22}
                          animate={{ scale: [1, 1.3, 1] }}
                          transition={{ repeat: Infinity, duration: 2 }}
                        />
                      )}
                      <circle
                        cx={pos.x}
                        cy={pos.y}
                        r={isActive ? 8 : 5.5}
                        fill={isActive ? "#fbbf24" : isDark ? "#27272a" : "#d4d4d8"}
                        stroke="#fbbf24"
                        strokeWidth={isActive ? 3 : 1.5}
                      />
                      <text
                        x={pos.x}
                        y={pos.y + 24}
                        textAnchor="middle"
                        className="font-mono text-[11px]"
                        fill={
                          isActive
                            ? "#fbbf24"
                            : isDark
                            ? "#a1a1aa"
                            : "#52525b"
                        }
                        fontWeight={isActive ? "700" : "400"}
                      >
                        {m.year}
                      </text>
                    </g>
                  );
                })}
              </svg>
              <p className="text-center text-[11px] font-mono text-zinc-500 mt-2">{labels.journeyHint}</p>
            </Tilt3DCard>
          </div>
        </div>

        {/* Certifications Strip */}
        <div>
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-zinc-400 mb-5">
            <Award size={14} className="text-amber-400" />
            <span>{labels.verifiedCredentialsCertifications}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CERTIFICATIONS.map((cert) => (
              <Tilt3DCard key={cert.id} maxTilt={10}>
                <button
                  type="button"
                  onClick={() => setPreviewCert(cert)}
                  className={`w-full text-left p-4 rounded-2xl border cursor-pointer transition ${
                    isDark
                      ? "bg-[#111319] border-zinc-800/90 hover:border-amber-400/40"
                      : "bg-white border-stone-200 hover:border-amber-500/50 shadow-sm"
                  }`}
                >
                  <p className="text-[10px] font-mono text-amber-400 mb-1">
                    {cert.status}
                  </p>
                  <h4 className="font-semibold text-sm mb-1 line-clamp-1">
                    {cert.title}
                  </h4>
                  <p
                    className={`text-xs ${
                      isDark ? "text-zinc-400" : "text-zinc-600"
                    }`}
                  >
                    {cert.issuer} · {cert.date}
                  </p>
                </button>
              </Tilt3DCard>
            ))}
          </div>
        </div>
      </div>

      {/* Certificate Image Modal */}
      <AnimatePresence>
        {previewCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full rounded-2xl bg-[#12141a] border border-zinc-800 overflow-hidden shadow-2xl"
            >
              <button
                onClick={() => setPreviewCert(null)}
                className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/70 text-white hover:bg-black cursor-pointer"
                aria-label={labels.closeCertificate}
              >
                <X size={16} />
              </button>
              <img
                src={previewCert.image}
                alt={previewCert.title}
                className="w-full max-h-[70vh] object-contain bg-black"
              />
              <div className="p-4 flex items-center justify-between text-xs font-mono text-zinc-300">
                <span>{previewCert.title}</span>
                <span className="text-amber-400">{labels.iD}{previewCert.certId}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
