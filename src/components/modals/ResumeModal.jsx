import { ResumeModalLabels as labels, resumeFile, resume as ResumePDF } from "../../data/resumeData";
import { motion, AnimatePresence } from "framer-motion";
import { X, Download, ExternalLink, FileText } from "lucide-react";

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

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
          initial={{ scale: 0.92, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.92, opacity: 0, y: 20 }}
          transition={{ type: "spring", stiffness: 260, damping: 24 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-4xl h-[85vh] rounded-2xl bg-[#12141a] border border-zinc-700/80 shadow-[0_30px_90px_rgba(0,0,0,0.9)] flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 bg-[#181b22] border-b border-zinc-800">
            <div className="flex items-center gap-2.5">
              <FileText size={16} className="text-amber-400" />
              <span className="text-xs sm:text-sm font-mono text-zinc-200">
                {resumeFile}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={ResumePDF}
                download={resumeFile}
                className="px-3.5 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-zinc-950 font-semibold text-xs flex items-center gap-1.5 transition"
              >
                <Download size={14} />{labels.downloadPDF}</a>
              <a
                href={ResumePDF}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs flex items-center gap-1.5 transition"
              >
                <ExternalLink size={14} />{labels.openTab}</a>
              <button
                onClick={onClose}
                aria-label={labels.closeResumeViewer}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 cursor-pointer transition"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* Embedded PDF Viewer */}
          <div className="flex-1 bg-zinc-900">
            <iframe
              src={ResumePDF}
              title={labels.resumeTitle}
              className="w-full h-full border-0"
            />
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
