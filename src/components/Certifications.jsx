import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Award,
  BadgeCheck,
  Calendar,
  Building2,
  Eye,
  X,
  Download,
  Sparkles,
  Network,
  Database,
  BrainCircuit,
  Cpu,
  GraduationCap,
  Layers,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";

// Safe clsx helper to prevent any runtime ReferenceError
const clsx = (...classes) => classes.flat().filter(Boolean).join(" ");

const certifications = [
  {
    id: "network-simulation",
    title: "Networking Simulation Workshop",
    issuer: "UG Computer Science Association",
    organization: "Department of Computer Science, VHNSN College",
    date: "25 February 2025",
    day: "25",
    month: "Feb",
    year: "2025",
    certId: "VHNSN-CS-NET-2025",
    image: "/Images/NETWORK.jpg",
    icon: <Network className="text-cyan-400" size={24} />,
    status: "Verified Participant",
    badgeColor: "text-cyan-400 bg-cyan-950/60 border-cyan-500/30",
    description: "Hands-on participation in the intensive one-day workshop on Network Simulation, packet routing, and network topologies organized by the UG Computer Science Association.",
    skills: ["Network Simulation", "Network Protocols", "Packet Routing", "Topology Design"],
    darkGradient: "bg-gradient-to-b from-cyan-500/15 via-slate-900 to-slate-950 border-cyan-500/30",
    lightGradient: "bg-gradient-to-b from-cyan-50/90 via-white to-cyan-50/30 border-cyan-200 shadow-lg shadow-cyan-500/5",
  },
  {
    id: "data-zealot-2025",
    title: "DATA ZEALOT 2025 Competition",
    issuer: "Dept. of Data Science (PG)",
    organization: "The American College, Madurai",
    date: "19 February 2025",
    day: "19",
    month: "Feb",
    year: "2025",
    certId: "AMER-DZ-2025-0219",
    image: "/Images/AMERICAN.jpg",
    icon: <Sparkles className="text-amber-400" size={24} />,
    status: "Event Participated",
    badgeColor: "text-amber-400 bg-amber-950/60 border-amber-500/30",
    description: "Participated representing VHNSN College in the inter-collegiate competition DATA ZEALOT 2025 in the 'As You Like It' event organized by Department of Data Science (PG).",
    skills: ["Data Science", "Inter-Collegiate", "Problem Solving", "Technical Showcase"],
    darkGradient: "bg-gradient-to-b from-amber-500/15 via-slate-900 to-slate-950 border-amber-500/30",
    lightGradient: "bg-gradient-to-b from-amber-50/90 via-white to-amber-50/30 border-amber-200 shadow-lg shadow-amber-500/5",
  },
  {
    id: "ibm-data-analytics",
    title: "IBM SkillsBuild: Data Analytics",
    issuer: "IBM SkillsBuild & ICT Academy",
    organization: "IBM SkillsBuild in Advanced IT Skills Program",
    date: "19 December 2025",
    day: "19",
    month: "Dec",
    year: "2025",
    certId: "G-2026-G5125-0039",
    image: "/Images/IBM.jpg",
    icon: <Database className="text-blue-400" size={24} />,
    status: "Grade A+ (Excellence)",
    badgeColor: "text-emerald-400 bg-emerald-950/60 border-emerald-500/30",
    description: "Successfully completed the specialized Certificate Course on Data Analytics with Grade A+ under the IBM SkillsBuild in Advanced IT Skills Program held at VHNSN College.",
    skills: ["Data Analytics", "Grade A+", "IBM SkillsBuild", "ICT Academy", "Data Insights"],
    darkGradient: "bg-gradient-to-b from-blue-500/15 via-slate-900 to-slate-950 border-blue-500/30",
    lightGradient: "bg-gradient-to-b from-blue-50/90 via-white to-blue-50/30 border-blue-200 shadow-lg shadow-blue-500/5",
  },
  {
    id: "ml-mini-project",
    title: "Machine Learning Mini-Project",
    issuer: "Dept. of Computer Science",
    organization: "VHNSN College (Resource Person: Arul Balasubramanian)",
    date: "December 2025",
    day: "Oct-Dec",
    month: "Q4",
    year: "2025",
    certId: "VHNSN-ML-PROJ-2025",
    image: "/Images/ML MINI PROJECT.jpg",
    icon: <BrainCircuit className="text-indigo-400" size={24} />,
    status: "Project Completed",
    badgeColor: "text-indigo-400 bg-indigo-950/60 border-indigo-500/30",
    description: "Completed mini-project in Machine Learning as an extension activity of the AI and ML webinar conducted by Industry Expert & Eminent Alumni Mr. B. Arul Balasubramanian.",
    skills: ["Machine Learning", "Mini-Project", "AI Pipelines", "Python Algorithms"],
    darkGradient: "bg-gradient-to-b from-indigo-500/15 via-slate-900 to-slate-950 border-indigo-500/30",
    lightGradient: "bg-gradient-to-b from-indigo-50/90 via-white to-indigo-50/30 border-indigo-200 shadow-lg shadow-indigo-500/5",
  },
  {
    id: "ml-alumni-training",
    title: "Machine Learning Alumni Training",
    issuer: "Dept. of Computer Science",
    organization: "VHNSN College (Eminent Alumni Training Activity)",
    date: "December 2025",
    day: "Oct-Dec",
    month: "Q4",
    year: "2025",
    certId: "VHNSN-ML-COURSE-2025",
    image: "/Images/ML3.jpg",
    icon: <Cpu className="text-purple-400" size={24} />,
    status: "Course Completed",
    badgeColor: "text-purple-400 bg-purple-950/60 border-purple-500/30",
    description: "Successfully participated in the comprehensive Machine Learning Course conducted by Industrial Expert & Department Eminent Alumni Arul Balasubramanian during Q4 2025.",
    skills: ["Machine Learning", "Model Training", "Data Preprocessing", "AI Foundations"],
    darkGradient: "bg-gradient-to-b from-purple-500/15 via-slate-900 to-slate-950 border-purple-500/30",
    lightGradient: "bg-gradient-to-b from-purple-50/90 via-white to-purple-50/30 border-purple-200 shadow-lg shadow-purple-500/5",
  },
  {
    id: "mushroom-culture-tech",
    title: "Mushroom Culture Technology",
    issuer: "VHNSN College (Autonomous)",
    organization: "Virudhunagar Hindu Nadars' Senthikumara Nadar College",
    date: "01 October 2024",
    day: "01",
    month: "Oct",
    year: "2024",
    certId: "VAC2389",
    image: "/Images/COURSE.jpg",
    icon: <GraduationCap className="text-emerald-400" size={24} />,
    status: "80% Marks (Passed)",
    badgeColor: "text-emerald-400 bg-emerald-950/60 border-emerald-500/30",
    description: "Awarded Value Added Course Certificate (V22BY2) for successfully completing the course during academic year 2023–2024 with 80% marks distinction.",
    skills: ["Value Added Course", "80% Marks", "Bio-Technology", "Academic Distinction"],
    darkGradient: "bg-gradient-to-b from-emerald-500/15 via-slate-900 to-slate-950 border-emerald-500/30",
    lightGradient: "bg-gradient-to-b from-emerald-50/90 via-white to-emerald-50/30 border-emerald-200 shadow-lg shadow-emerald-500/5",
  },
];

function Certifications() {
  const { isDark } = useTheme();
  const [selectedCert, setSelectedCert] = useState(null);
  const [activeYear, setActiveYear] = useState("all");

  const filteredCerts = activeYear === "all"
    ? certifications
    : certifications.filter((c) => c.year === activeYear);

  return (
    <section
      id="certifications"
      className={clsx('relative', 'py-24', 'sm:py-32', 'px-4', 'sm:px-6', 'md:px-10', 'lg:px-16', 'overflow-hidden')}
    >
      {/* Background ambient lighting */}
      <div className={clsx('absolute', 'top-1/3', 'left-1/3', 'w-96', 'h-96', 'bg-cyan-500/10', 'rounded-full', 'blur-[150px]', 'pointer-events-none')} />
      <div className={clsx('absolute', 'bottom-10', 'right-10', 'w-96', 'h-96', 'bg-indigo-600/10', 'rounded-full', 'blur-[150px]', 'pointer-events-none')} />

      <div className={clsx('max-w-7xl', 'mx-auto', 'w-full', 'relative', 'z-10')}>
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-mono mb-3 ${
            isDark
              ? "bg-cyan-950/60 border-cyan-500/30 text-cyan-300 shadow-cyan-950/40"
              : "bg-cyan-50 border-cyan-200 text-cyan-700 font-semibold"
          }`}>
            <Award size={13} />
            <span>CREDENTIALS & ACADEMIC ACHIEVEMENTS</span>
          </div>
          <h2 className={`text-3xl sm:text-5xl font-extrabold tracking-tight ${
            isDark ? "text-white" : "text-slate-900"
          }`}>
            Verified <span className={clsx('bg-gradient-to-r', 'from-cyan-400', 'to-indigo-500', 'bg-clip-text', 'text-transparent')}>Certifications</span>
          </h2>
          <div className={clsx('w-20', 'h-1', 'bg-gradient-to-r', 'from-cyan-400', 'to-indigo-500', 'mx-auto', 'mt-4', 'rounded-full')} />
        </motion.div>

        {/* Date / Year Wise Filter Tabs */}
        <div className="flex items-center justify-center gap-2.5 mb-12">
          {["all", "2025", "2024"].map((year) => (
            <motion.button
              key={year}
              onClick={() => setActiveYear(year)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-5 py-2 rounded-full text-xs font-mono font-semibold border transition-all cursor-pointer ${
                activeYear === year
                  ? isDark
                    ? "bg-gradient-to-r from-cyan-500 to-indigo-600 text-white border-cyan-400 shadow-lg shadow-cyan-950/60"
                    : "bg-gradient-to-r from-cyan-500 to-indigo-600 text-white border-transparent shadow-md"
                  : isDark
                    ? "bg-slate-900/80 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700"
                    : "bg-white border-slate-200 text-slate-600 hover:text-slate-900 shadow-sm"
              }`}
            >
              {year === "all" ? "All Certificates (6)" : `Year ${year}`}
            </motion.button>
          ))}
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {filteredCerts.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              viewport={{ once: true }}
              whileHover={{ y: -6, scale: 1.015 }}
              className={`relative rounded-3xl p-5 sm:p-6 border backdrop-blur-xl flex flex-col justify-between transition-all duration-300 group shadow-xl ${
                isDark ? cert.darkGradient : cert.lightGradient
              }`}
            >
              {/* Backlight glow */}
              <div className={clsx('absolute', '-inset-0.5', 'bg-gradient-to-r', 'from-cyan-500/20', 'to-indigo-500/20', 'rounded-3xl', 'blur-xl', 'opacity-0', 'group-hover:opacity-100', 'transition-opacity', 'duration-500', 'pointer-events-none')} />

              <div className="relative z-10 flex flex-col justify-between h-full">
                <div>
                  
                  {/* Top Bar: Icon & Date Badge */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className={`w-11 h-11 rounded-2xl border flex items-center justify-center shadow-md group-hover:scale-110 transition-transform ${
                      isDark ? "bg-slate-950/90 border-slate-800" : "bg-white border-slate-200"
                    }`}>
                      {cert.icon}
                    </div>

                    {/* Prominent Date, Month, Year Badge */}
                    <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-mono font-semibold ${
                      isDark
                        ? "bg-slate-950/80 border-cyan-500/30 text-cyan-300 shadow-inner"
                        : "bg-cyan-50 border-cyan-200 text-cyan-800 shadow-sm"
                    }`}>
                      <Calendar size={12} className="text-cyan-500" />
                      <span>{cert.date}</span>
                    </div>
                  </div>

                  {/* Thumbnail Preview of Certificate Image */}
                  <div
                    onClick={() => setSelectedCert(cert)}
                    className={`relative w-full h-44 rounded-2xl overflow-hidden border mb-4 cursor-pointer group/thumb shadow-md ${
                      isDark ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-100"
                    }`}
                  >
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="w-full h-full object-cover object-center group-hover/thumb:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-60 group-hover/thumb:opacity-40 transition-opacity" />
                    
                    {/* Hover Overlay Button */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/thumb:opacity-100 transition-opacity bg-slate-950/40 backdrop-blur-[2px]">
                      <span className="px-3.5 py-1.5 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-lg transform translate-y-2 group-hover/thumb:translate-y-0 transition-transform">
                        <Eye size={14} />
                        Preview Image
                      </span>
                    </div>

                    {/* Status Badge Over Image */}
                    <div className="absolute bottom-2.5 left-2.5">
                      <span className={`px-2.5 py-0.5 rounded-md text-[11px] font-mono font-medium border backdrop-blur-md ${cert.badgeColor}`}>
                        {cert.status}
                      </span>
                    </div>
                  </div>

                  {/* Title & Organization */}
                  <h3 className={`text-base sm:text-lg font-bold mb-1 tracking-tight group-hover:text-cyan-400 transition-colors line-clamp-1 ${
                    isDark ? "text-white" : "text-slate-900"
                  }`}>
                    {cert.title}
                  </h3>

                  <p className={`text-xs font-medium mb-3 flex items-center gap-1.5 truncate ${
                    isDark ? "text-slate-400" : "text-slate-600"
                  }`}>
                    <Building2 size={13} className="text-cyan-500 flex-shrink-0" />
                    <span className="truncate">{cert.organization}</span>
                  </p>

                  <p className={`text-xs leading-relaxed mb-4 line-clamp-2 ${
                    isDark ? "text-slate-300" : "text-slate-600"
                  }`}>
                    {cert.description}
                  </p>
                </div>

                {/* Skills tags & View Action */}
                <div className={`pt-3 border-t flex flex-col gap-3 ${
                  isDark ? "border-slate-800/80" : "border-slate-200/80"
                }`}>
                  <div className="flex flex-wrap gap-1.5">
                    {cert.skills.slice(0, 3).map((s) => (
                      <span
                        key={s}
                        className={`px-2 py-0.5 rounded-lg text-[10px] font-mono border transition-colors ${
                          isDark
                            ? "bg-slate-950/80 text-slate-300 border-slate-800"
                            : "bg-slate-100 text-slate-700 border-slate-200"
                        }`}
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  {/* View Certificate Modal Trigger */}
                  <motion.button
                    onClick={() => setSelectedCert(cert)}
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 border transition-all cursor-pointer shadow-sm ${
                      isDark
                        ? "bg-slate-950/90 hover:bg-gradient-to-r hover:from-cyan-500 hover:to-indigo-600 text-white border-cyan-500/40 hover:border-transparent hover:shadow-[0_0_15px_rgba(6,182,212,0.3)]"
                        : "bg-white hover:bg-gradient-to-r hover:from-cyan-500 hover:to-indigo-600 text-slate-800 hover:text-white border-slate-300 hover:border-transparent hover:shadow-md"
                    }`}
                  >
                    <Eye size={15} className="text-cyan-500 group-hover:text-white transition-colors" />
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
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 flex-shrink-0">
                    <Award size={22} />
                  </div>
                  <div>
                    <h3 className={`text-base sm:text-lg font-bold truncate max-w-xs sm:max-w-md ${
                      isDark ? "text-white" : "text-slate-900"
                    }`}>
                      {selectedCert.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono mt-0.5">
                      <span className="text-cyan-400 font-semibold">{selectedCert.date}</span>
                      <span className={isDark ? "text-slate-500" : "text-slate-400"}>•</span>
                      <span className={isDark ? "text-slate-400" : "text-slate-600"}>{selectedCert.organization}</span>
                    </div>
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
                  <span>Credential Authenticity Verified • {selectedCert.date}</span>
                </div>

                <div className="flex items-center gap-2.5">
                  <a
                    href={selectedCert.image}
                    download={`${selectedCert.id}.jpg`}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border font-semibold transition-all ${
                      isDark
                        ? "bg-slate-900 border-slate-800 text-slate-300 hover:text-white hover:border-cyan-500/40"
                        : "bg-slate-100 border-slate-200 text-slate-700 hover:text-slate-900"
                    }`}
                  >
                    <Download size={14} />
                    <span>Download Certificate</span>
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

    </section>
  );
}

export default Certifications;