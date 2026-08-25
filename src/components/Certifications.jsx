<<<<<<< HEAD
function Certifications() {
  return (
    <section className="max-w-6xl mx-auto py-20">
      <h2 className="text-4xl font-bold mb-10">
        Certifications
      </h2>

      <div className="grid md:grid-cols-3 gap-5">

        <div className="bg-slate-800 p-5 rounded">
          Python Programming
        </div>

        <div className="bg-slate-800 p-5 rounded">
          Web Development
        </div>

        <div className="bg-slate-800 p-5 rounded">
          Data Analytics
        </div>

      </div>
=======
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Award,
  BadgeCheck,
  Database,
  Globe,
  Sparkles,
  ExternalLink,
  Eye,
  X,
  CheckCircle2,
  Calendar,
  Building2,
  ShieldCheck,
  Download,
  Maximize2,
} from "lucide-react";
import { FaPython, FaReact } from "react-icons/fa";
import { SiPandas } from "react-icons/si";
import { useTheme } from "../context/ThemeContext";

// Import certificate images from assets folder
import pythonCertImg from "../assets/python_certificate.jpg";
import mernCertImg from "../assets/mern_certificate.jpg";
import mlCertImg from "../assets/ml_certificate.jpg";

// Safe clsx helper to prevent any runtime ReferenceError
const clsx = (...classes) => classes.flat().filter(Boolean).join(" ");

const certifications = [
  {
    id: "python",
    title: "Python Programming & Algorithms",
    issuer: "Certified Training / Academic Track",
    organization: "Computer Science Academic Board & Training",
    certId: "CERT-PY-2026-8842",
    issueDate: "Academic Year 2025 - 2026",
    image: pythonCertImg,
    iconDark: <FaPython className="text-yellow-400" size={26} />,
    iconLight: <FaPython className="text-amber-500" size={26} />,
    accentColor: "from-amber-400 to-yellow-500",
    status: "Verified",
    description: "Core Python syntax, Object-Oriented Programming, data structures, algorithm design, and file I/O operations.",
    skills: ["Python 3", "OOP", "Data Structures", "Algorithms", "File Handling"],
    darkGradient: "bg-gradient-to-b from-yellow-500/15 via-slate-900 to-slate-950 border-yellow-500/30",
    lightGradient: "bg-gradient-to-b from-amber-50/90 via-white to-amber-50/30 border-amber-200 shadow-lg shadow-amber-500/5",
  },
  {
    id: "mern",
    title: "Full Stack Web Development (MERN)",
    issuer: "DCE Technology & Academic Practical",
    organization: "DCE Technology Software Division",
    certId: "CERT-MERN-2026-9041",
    issueDate: "December 2025 - Present",
    image: mernCertImg,
    iconDark: <FaReact className="text-cyan-400" size={26} />,
    iconLight: <FaReact className="text-cyan-600" size={26} />,
    accentColor: "from-cyan-400 to-blue-500",
    status: "Verified",
    description: "Modern frontend state management, REST API architecture with Express & Node.js, and MongoDB database schema design.",
    skills: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "JWT Auth"],
    darkGradient: "bg-gradient-to-b from-cyan-500/15 via-slate-900 to-slate-950 border-cyan-500/30",
    lightGradient: "bg-gradient-to-b from-cyan-50/90 via-white to-cyan-50/30 border-cyan-200 shadow-lg shadow-cyan-500/5",
  },
  {
    id: "ml",
    title: "Data Analytics & Machine Learning",
    issuer: "Practical Project Track",
    organization: "Applied Machine Learning & Data Systems Track",
    certId: "CERT-AIML-2026-7219",
    issueDate: "Academic Year 2025 - 2026",
    image: mlCertImg,
    iconDark: <SiPandas className="text-indigo-400" size={26} />,
    iconLight: <SiPandas className="text-indigo-600" size={26} />,
    accentColor: "from-indigo-400 to-purple-500",
    status: "Verified",
    description: "Data exploration, preprocessing pipelines with Pandas & NumPy, ML model training, and Streamlit dashboard integration.",
    skills: ["Pandas", "NumPy", "Scikit-Learn", "Streamlit", "Excel", "Data Modeling"],
    darkGradient: "bg-gradient-to-b from-indigo-500/15 via-slate-900 to-slate-950 border-indigo-500/30",
    lightGradient: "bg-gradient-to-b from-indigo-50/90 via-white to-indigo-50/30 border-indigo-200 shadow-lg shadow-indigo-500/5",
  },
];

function Certifications() {
  const { isDark } = useTheme();
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section
      id="certifications"
      className="relative py-24 sm:py-32 px-4 sm:px-6 md:px-10 lg:px-16 overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-cyan-500/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-mono mb-3 ${
            isDark
              ? "bg-cyan-950/60 border-cyan-500/30 text-cyan-300"
              : "bg-cyan-50 border-cyan-200 text-cyan-700 font-semibold"
          }`}>
            <Award size={12} />
            <span>CREDENTIALS & SPECIALIZATIONS</span>
          </div>
          <h2 className={`text-3xl sm:text-5xl font-extrabold tracking-tight ${
            isDark ? "text-white" : "text-slate-900"
          }`}>
            Verified <span className="bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent">Certifications</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-indigo-500 mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`relative rounded-3xl p-6 sm:p-7 border backdrop-blur-xl flex flex-col justify-between transition-all duration-300 group shadow-xl ${
                isDark ? cert.darkGradient : cert.lightGradient
              }`}
            >
              {/* Backlight glow */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="relative z-10 flex flex-col justify-between h-full">
                <div>
                  {/* Header */}
                  <div className="flex items-center justify-between mb-5">
                    <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center shadow-md group-hover:scale-110 transition-transform ${
                      isDark
                        ? "bg-slate-950/90 border-slate-800"
                        : "bg-white border-slate-200"
                    }`}>
                      {isDark ? cert.iconDark : cert.iconLight}
                    </div>
                    <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11px] font-medium shadow-sm ${
                      isDark
                        ? "bg-emerald-950/60 border-emerald-500/30 text-emerald-400"
                        : "bg-emerald-50 border-emerald-200 text-emerald-700 font-semibold"
                    }`}>
                      <BadgeCheck size={13} />
                      <span>{cert.status}</span>
                    </div>
                  </div>

                  <h3 className={`text-lg sm:text-xl font-bold mb-1.5 tracking-tight group-hover:text-cyan-400 transition-colors ${
                    isDark ? "text-white" : "text-slate-900"
                  }`}>
                    {cert.title}
                  </h3>

                  <p className={`text-xs font-mono mb-4 ${
                    isDark ? "text-slate-400" : "text-slate-500"
                  }`}>
                    {cert.issuer}
                  </p>

                  <p className={`text-xs sm:text-sm leading-relaxed mb-6 ${
                    isDark ? "text-slate-300" : "text-slate-600"
                  }`}>
                    {cert.description}
                  </p>
                </div>

                {/* Skills covered & View Certificate Action */}
                <div className={`pt-4 border-t flex flex-col gap-4 ${
                  isDark ? "border-slate-800/80" : "border-slate-200/80"
                }`}>
                  <div className="flex flex-wrap gap-1.5">
                    {cert.skills.map((s) => (
                      <motion.span
                        key={s}
                        whileHover={{ scale: 1.1, y: -2 }}
                        className={`px-2.5 py-0.5 rounded-lg text-[11px] font-mono border transition-colors cursor-default ${
                          isDark
                            ? "bg-slate-950/80 hover:bg-slate-900 text-slate-300 hover:text-cyan-300 border-slate-800 hover:border-cyan-500/40"
                            : "bg-white hover:bg-slate-50 text-slate-700 hover:text-cyan-700 border-slate-200 hover:border-cyan-400 shadow-sm"
                        }`}
                      >
                        {s}
                      </motion.span>
                    ))}
                  </div>

                  {/* View Certificate Button */}
                  <motion.button
                    onClick={() => setSelectedCert(cert)}
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 400, damping: 15 }}
                    className={`w-full py-3 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 border transition-all duration-300 cursor-pointer shadow-md ${
                      isDark
                        ? "bg-slate-950/90 hover:bg-gradient-to-r hover:from-cyan-500 hover:to-indigo-600 text-white border-cyan-500/40 hover:border-transparent hover:shadow-[0_0_20px_rgba(6,182,212,0.4)]"
                        : "bg-white hover:bg-gradient-to-r hover:from-cyan-500 hover:to-indigo-600 text-slate-800 hover:text-white border-slate-300 hover:border-transparent hover:shadow-md"
                    }`}
                  >
                    <Eye size={16} className="text-cyan-500 group-hover:text-white transition-colors" />
                    <span>View Certificate</span>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* ========================================================= */}
      {/* INTERACTIVE CERTIFICATE PICTURE MODAL VIEWER             */}
      {/* ========================================================= */}
      <AnimatePresence>
        {selectedCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
            {/* Dark Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCert(null)}
              className="fixed inset-0 bg-slate-950/85 backdrop-blur-md transition-opacity"
            />

            {/* Certificate Modal Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              className={`relative w-full max-w-4xl rounded-3xl p-4 sm:p-6 md:p-8 shadow-2xl border z-10 overflow-hidden ${
                isDark
                  ? "bg-[#0a0f1d] border-cyan-500/40 text-white shadow-cyan-950/60"
                  : "bg-white border-slate-300 text-slate-900 shadow-2xl"
              }`}
            >
              {/* Top ambient glow */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />

              {/* Modal Top Header Bar */}
              <div className="relative z-10 flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400">
                    <Award size={22} />
                  </div>
                  <div>
                    <h3 className={`text-base sm:text-lg font-bold truncate max-w-xs sm:max-w-md ${
                      isDark ? "text-white" : "text-slate-900"
                    }`}>
                      {selectedCert.title}
                    </h3>
                    <p className={`text-xs font-mono ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                      {selectedCert.issuer} • {selectedCert.certId}
                    </p>
                  </div>
                </div>

                {/* Close Button */}
                <button
                  onClick={() => setSelectedCert(null)}
                  className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                    isDark
                      ? "bg-slate-900/80 border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800"
                      : "bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-200"
                  }`}
                >
                  <X size={20} />
                </button>
              </div>

              {/* High-Resolution Certificate Picture Display Frame */}
              <div className={`relative rounded-2xl overflow-hidden border-2 shadow-2xl flex items-center justify-center p-1 sm:p-2 group ${
                isDark ? "border-cyan-500/30 bg-slate-950" : "border-slate-300 bg-slate-100"
              }`}>
                <img
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  className="w-full h-auto max-h-[70vh] object-contain rounded-xl shadow-lg transition-transform duration-300"
                />
              </div>

              {/* Bottom Actions Toolbar */}
              <div className="mt-4 pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2 text-emerald-400 font-mono">
                  <BadgeCheck size={16} />
                  <span>Credential Authenticity Verified</span>
                </div>

                <div className="flex items-center gap-2.5">
                  <a
                    href={selectedCert.image}
                    download={`${selectedCert.id}_certificate.jpg`}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border font-semibold transition-all ${
                      isDark
                        ? "bg-slate-900 border-slate-800 text-slate-300 hover:text-white hover:border-cyan-500/40"
                        : "bg-slate-100 border-slate-200 text-slate-700 hover:text-slate-900"
                    }`}
                  >
                    <Download size={14} />
                    <span>Download Image</span>
                  </a>

                  <button
                    onClick={() => setSelectedCert(null)}
                    className="px-5 py-2 rounded-xl font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-indigo-400 hover:from-cyan-300 hover:to-indigo-300 transition-all cursor-pointer shadow-md"
                  >
                    Close
                  </button>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

>>>>>>> a0deadb (feat: initialize project structure with core components, theme context, and asset files)
    </section>
  );
}

export default Certifications;