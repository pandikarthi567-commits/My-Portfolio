import { CodeMonitorModalLabels as labels, monitorOutput, codeFile, ENGINEER_CODE_SNIPPET } from "../../data/studioData";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Play, Terminal as TerminalIcon, Copy, Check } from "lucide-react";

export default function CodeMonitorModal({ isOpen, onClose }) {
  const [output, setOutput] = useState(null);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleRun = () => {
    setOutput(monitorOutput);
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
          <div className="hidden sm:block absolute -left-8 -top-6 -rotate-6 w-28 p-2.5 bg-[#fef08a] text-zinc-900 rounded shadow-xl text-[11px] font-script font-bold leading-tight z-20">{labels.keepSQLCleanShipDaily}</div>

          {/* Playful Sticky Note on bottom-right */}
          <div className="hidden sm:block absolute -right-6 -bottom-5 rotate-6 w-28 p-2.5 bg-[#fde047] text-zinc-900 rounded shadow-xl text-[11px] font-script font-bold leading-tight z-20">{labels.stackBadge}</div>

          {/* Monitor Frame */}
          <div className="rounded-2xl bg-[#111318] border border-zinc-700/80 shadow-[0_30px_90px_rgba(0,0,0,0.9)] overflow-hidden">
            {/* Title bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#181b22] border-b border-zinc-800">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500/90" />
                <span className="w-3 h-3 rounded-full bg-amber-400/90" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/90" />
                <span className="ml-3 text-xs font-mono text-zinc-400">
                  {codeFile}{labels.portfolio}</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopy}
                  className="px-2.5 py-1 rounded-md bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-mono flex items-center gap-1 cursor-pointer transition"
                >
                  {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                  {copied ? labels.copied : labels.copy}
                </button>
                <button
                  onClick={handleRun}
                  className="px-3 py-1 rounded-md bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-xs font-mono flex items-center gap-1 cursor-pointer transition"
                >
                  <Play size={12} />{labels.run}</button>
                <button
                  onClick={onClose}
                  aria-label={labels.closeMonitor}
                  className="p-1 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-800 cursor-pointer transition"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Code Editor Body */}
            <div className="p-5 sm:p-6 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto bg-[#0d0f14] text-zinc-200">
              <pre className="whitespace-pre-wrap">
                <code>{ENGINEER_CODE_SNIPPET}</code>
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
                  <TerminalIcon size={12} /> <span>{labels.output}</span>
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
