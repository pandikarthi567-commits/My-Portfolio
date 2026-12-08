import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Play, Terminal as TerminalIcon, Copy, Check } from "lucide-react";
import { ENGINEER_CODE_SNIPPET, PROFILE } from "../../data/portfolioData";

export default function CodeMonitorModal({ isOpen, onClose }) {
  const [output, setOutput] = useState(null);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleRun = () => {
    setOutput([
      `> node karthik.js`,
      `✓ ${PROFILE.name} — ${PROFILE.role}`,
      `✓ Stack: ${PROFILE.coreStack.join(", ")}`,
      `✓ Status: ${PROFILE.availability} (${PROFILE.email})`,
    ]);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(ENGINEER_CODE_SNIPPET);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          transition={{ type: "spring", stiffness: 260, damping: 24 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-2xl"
        >
          {/* Playful Sticky Note on top-left */}
          <div className="hidden sm:block absolute -left-8 -top-6 -rotate-6 w-28 p-2.5 bg-[#fef08a] text-zinc-900 rounded shadow-xl text-[11px] font-script font-bold leading-tight z-20">
            Keep SQL clean & ship daily! ☕
          </div>

          {/* Playful Sticky Note on bottom-right */}
          <div className="hidden sm:block absolute -right-6 -bottom-5 rotate-6 w-28 p-2.5 bg-[#fde047] text-zinc-900 rounded shadow-xl text-[11px] font-script font-bold leading-tight z-20">
            C# + MERN + Python ML 🚀
          </div>

          {/* Monitor Frame */}
          <div className="rounded-2xl bg-[#111318] border border-zinc-700/80 shadow-[0_30px_90px_rgba(0,0,0,0.9)] overflow-hidden">
            {/* Title bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#181b22] border-b border-zinc-800">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500/90" />
                <span className="w-3 h-3 rounded-full bg-amber-400/90" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/90" />
                <span className="ml-3 text-xs font-mono text-zinc-400">
                  karthik.js — ~/portfolio
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopy}
                  className="px-2.5 py-1 rounded-md bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-mono flex items-center gap-1 cursor-pointer transition"
                >
                  {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                  {copied ? "Copied" : "Copy"}
                </button>
                <button
                  onClick={handleRun}
                  className="px-3 py-1 rounded-md bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-xs font-mono flex items-center gap-1 cursor-pointer transition"
                >
                  <Play size={12} /> Run
                </button>
                <button
                  onClick={onClose}
                  aria-label="Close monitor"
                  className="p-1 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-800 cursor-pointer transition"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Code Editor Body */}
            <div className="p-5 sm:p-6 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto bg-[#0d0f14] text-zinc-200">
              <pre className="whitespace-pre-wrap">
                <code>
                  <span className="text-purple-400">const</span>{" "}
                  <span className="text-amber-300">karthik</span>{" "}
                  <span className="text-zinc-400">=</span>{" "}
                  <span className="text-zinc-400">{"{"}</span>
                  {"\n  "}
                  <span className="text-sky-300">name</span>:{" "}
                  <span className="text-emerald-300">"Karthik P"</span>,
                  {"\n  "}
                  <span className="text-sky-300">role</span>:{" "}
                  <span className="text-emerald-300">"Software & Full-Stack Developer"</span>,
                  {"\n  "}
                  <span className="text-sky-300">stack</span>: [
                  <span className="text-emerald-300">"React"</span>,{" "}
                  <span className="text-emerald-300">"Node.js"</span>,{" "}
                  <span className="text-emerald-300">"C# / .NET"</span>,{" "}
                  <span className="text-emerald-300">"Python"</span>,{" "}
                  <span className="text-emerald-300">"SQL"</span>,{" "}
                  <span className="text-emerald-300">"MongoDB"</span>],
                  {"\n  "}
                  <span className="text-sky-300">currently</span>:{" "}
                  <span className="text-emerald-300">"Software Developer @ NavaNala Technologies"</span>,
                  {"\n  "}
                  <span className="text-sky-300">education</span>:{" "}
                  <span className="text-emerald-300">"B.Sc Computer Science (2023–2026)"</span>,
                  {"\n  "}
                  <span className="text-sky-300">approach</span>:{" "}
                  <span className="text-emerald-300">"Ship fast, write clean SQL, automate the boring stuff."</span>,
                  {"\n"}
                  <span className="text-zinc-400">{"}"}</span>;
                </code>
              </pre>
            </div>

            {/* Terminal Output */}
            {output && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                className="border-t border-zinc-800 bg-[#08090c] px-5 py-4 font-mono text-xs space-y-1.5"
              >
                <div className="flex items-center gap-1.5 text-zinc-500 mb-1">
                  <TerminalIcon size={12} /> <span>OUTPUT</span>
                </div>
                {output.map((line, i) => (
                  <p
                    key={i}
                    className={i === 0 ? "text-amber-400" : "text-emerald-400"}
                  >
                    {line}
                  </p>
                ))}
              </motion.div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
