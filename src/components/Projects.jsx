import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  CheckCircle2,
  FolderKanban,
  Code2,
  Bot,
  Eye,
  X,
  Maximize2,
  Sparkles,
  Globe,
  BrainCircuit,
  Terminal,
} from "lucide-react";
import { FaGithub, FaReact, FaPython, FaNodeJs } from "react-icons/fa";
import { SiMongodb, SiStreamlit, SiScikitlearn, SiPandas } from "react-icons/si";
import { useTheme } from "../context/ThemeContext";

const projectCategories = [
  { id: "all", name: "All Projects" },
  { id: "web", name: "Web Languages (MERN / JS)", icon: Globe },
  { id: "ml", name: "Machine Learning (Python & AI)", icon: BrainCircuit },
];

const projects = [
  {
    id: 1,
    title: "Job Portal With Resume Screening Service",
    badge: "MERN + AI / NLP",
    categoryType: "web", // also matches "ml" due to dual nature
    domain: "Full-Stack Web & AI Engineering",
    summary: "Full-stack employment portal featuring automated resume screening, intelligent candidate ranking, and streamlined interview management.",
    image: "/Images/Job%20Portal.png",
    icon: Code2,
    description: [
      "Developed a full-stack MERN application automating end-to-end recruitment, applicant tracking, and scheduling.",
      "Integrated a Python NLP engine computing semantic similarity vectors to rank candidate resumes against job specifications.",
      "Engineered secure role-based access control (JWT), in-browser resume builder with dynamic PDF export, and real-time email alerts.",
    ],
    webLanguages: ["React.js", "JavaScript (ES6+)", "Node.js", "Express.js", "MongoDB Atlas", "Tailwind CSS", "REST APIs", "JWT"],
    mlLanguages: ["Python 3", "NLP Semantic Matching", "Vector Cosine Similarity", "Automated Resume Screener"],
    github: "https://github.com/pandikarthi567-commits/Jobportal-frontend",
    live: "https://jobportal-frontend-lac.vercel.app/",
  },
  {
    id: 2,
    title: "Machine Learning Prediction App",
    badge: "Python & Streamlit",
    categoryType: "ml",
    domain: "Machine Learning, Analytics & EDA",
    summary: "Interactive data science dashboard with trained ML classification algorithms, EDA pipelines, and live real-time inference.",
    image: "/Images/MAchine%20learning.png",
    icon: Bot,
    description: [
      "Built an intuitive web application providing interactive machine learning model inference and predictive analytics.",
      "Implemented comprehensive data preprocessing pipelines, exploratory data analysis (EDA), and data visualizations.",
      "Deployed multi-model benchmarking comparisons and parameter tuning directly within the Streamlit ecosystem.",
    ],
    webLanguages: ["Streamlit UI", "Web Components", "Cloud Hosting"],
    mlLanguages: ["Python 3", "Scikit-Learn", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Classification & Regression Models"],
    github: "https://github.com/pandikarthi567-commits/Streamlit-app",
    live: "https://machine-learning-algorithms.streamlit.app/",
  },
];

function Projects() {
  const { isDark } = useTheme();
  const [selectedImg, setSelectedImg] = useState(null);
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProjects = activeCategory === "all"
    ? projects
    : projects.filter((p) => p.categoryType === activeCategory);

  return (
    <section
      id="projects"
      className="relative py-24 sm:py-32 px-4 sm:px-6 md:px-10 lg:px-16 overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-indigo-600/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full relative z-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-mono mb-3 ${
            isDark
              ? "bg-cyan-950/60 border-cyan-500/30 text-cyan-300 shadow-cyan-950/40"
              : "bg-cyan-50 border-cyan-200 text-cyan-700 font-semibold"
          }`}>
            <FolderKanban size={13} />
            <span>FULL-STACK & MACHINE LEARNING PORTFOLIO</span>
          </div>
          <h2 className={`text-3xl sm:text-5xl font-extrabold tracking-tight ${
            isDark ? "text-white" : "text-slate-900"
          }`}>
            Featured <span className="bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-indigo-500 mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* Web Languages vs ML Languages Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {projectCategories.map((cat) => {
            const CatIcon = cat.icon;
            return (
              <motion.button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-mono font-semibold border transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? isDark
                      ? "bg-gradient-to-r from-cyan-500 to-indigo-600 text-white border-cyan-400 shadow-lg shadow-cyan-950/60"
                      : "bg-gradient-to-r from-cyan-500 to-indigo-600 text-white border-transparent shadow-md"
                    : isDark
                      ? "bg-slate-900/80 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700"
                      : "bg-white border-slate-200 text-slate-600 hover:text-slate-900 shadow-sm"
                }`}
              >
                {CatIcon && <CatIcon size={14} className={activeCategory === cat.id ? "text-white" : "text-cyan-500"} />}
                <span>{cat.name}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Projects Cards List */}
        <div className="space-y-8 sm:space-y-12 min-h-[400px]">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const IconComponent = project.icon || Code2;

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 25, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.98 }}
                  transition={{ duration: 0.4 }}
                  whileHover={{ y: -6, scale: 1.008 }}
                  className={`relative rounded-3xl p-5 sm:p-7 md:p-8 border backdrop-blur-xl transition-all duration-300 shadow-xl group ${
                    isDark
                      ? "bg-gradient-to-b from-[#0e1628]/90 via-slate-900/80 to-[#070b14]/90 border-slate-800 hover:border-cyan-500/40"
                      : "bg-white border-slate-200 shadow-[0_20px_50px_rgba(0,0,0,0.06)] hover:border-cyan-400/60 hover:shadow-[0_25px_60px_rgba(6,182,212,0.12)]"
                  }`}
                >
                {/* Backlight Glow Accent */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">

                  {/* Left Side: Full Screenshot Showcase with Browser Frame Mockup */}
                  <div className="lg:col-span-5 w-full">
                    <div className={`relative rounded-2xl border shadow-xl overflow-hidden group/img transition-all ${
                      isDark ? "bg-[#050811] border-slate-800 hover:border-cyan-500/50" : "bg-slate-100 border-slate-200 hover:border-cyan-400/60"
                    }`}>
                      
                      {/* Browser Window Mockup Top Bar */}
                      <div className={`px-3 py-2 border-b flex items-center justify-between text-[10px] font-mono ${
                        isDark ? "bg-slate-950/80 border-slate-800 text-slate-400" : "bg-slate-200/80 border-slate-300 text-slate-600"
                      }`}>
                        <div className="flex items-center gap-1.5">
                          <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                          <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                        </div>
                        <div className={`px-2 py-0.5 rounded-md truncate max-w-[160px] text-center text-[10px] ${
                          isDark ? "bg-slate-900 text-slate-400" : "bg-white text-slate-600 shadow-sm"
                        }`}>
                          {project.title.split(" ")[0].toLowerCase()}.app
                        </div>
                        <button
                          onClick={() => setSelectedImg(project)}
                          title="Expand Full Screenshot"
                          className="p-1 hover:text-cyan-400 transition-colors cursor-pointer"
                        >
                          <Maximize2 size={12} />
                        </button>
                      </div>

                      {/* Full Image Display Container (Fully Visible, No Cropping) */}
                      <div
                        onClick={() => setSelectedImg(project)}
                        className="relative w-full aspect-[16/9] flex items-center justify-center cursor-pointer overflow-hidden bg-slate-950/60"
                      >
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-contain transition-transform duration-500 group-hover/img:scale-102"
                          loading="lazy"
                        />
                        
                        {/* Hover Overlay with Preview & Live Action */}
                        <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-[1.5px] opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 p-3">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedImg(project);
                            }}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-slate-900/90 hover:bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-700 shadow-lg cursor-pointer transition-all"
                          >
                            <Eye size={13} className="text-cyan-400" />
                            <span>Full View</span>
                          </button>

                          {project.live && project.live !== "#" && (
                            <a
                              href={project.live}
                              target="_blank"
                              rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-950 bg-cyan-400 hover:bg-cyan-300 px-3 py-1.5 rounded-xl shadow-lg transition-all"
                            >
                              <span>Open Live</span>
                              <ExternalLink size={12} />
                            </a>
                          )}
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* Right Side: Project Details */}
                  <div className="lg:col-span-7 flex flex-col justify-between h-full">
                    
                    {/* Header Row */}
                    <div className="flex items-start gap-3.5 pb-4 border-b border-slate-800/60">
                      <div className={`w-11 h-11 rounded-2xl border flex items-center justify-center shadow-md group-hover:scale-105 transition-transform shrink-0 mt-0.5 ${
                        isDark
                          ? "bg-slate-950 border-slate-800 text-cyan-400"
                          : "bg-slate-50 border-slate-200 text-cyan-600"
                      }`}>
                        <IconComponent size={22} />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                          <span className={`px-2.5 py-0.5 rounded-full border text-[11px] font-mono font-medium ${
                            isDark
                              ? "bg-cyan-950/60 border-cyan-500/30 text-cyan-300"
                              : "bg-cyan-50 border-cyan-200 text-cyan-700 font-semibold"
                          }`}>
                            {project.badge}
                          </span>
                          <span className={`px-2.5 py-0.5 rounded-full border text-[11px] font-mono font-medium ${
                            isDark
                              ? "bg-emerald-950/60 border-emerald-500/30 text-emerald-400"
                              : "bg-emerald-50 border-emerald-200 text-emerald-700 font-semibold"
                          }`}>
                            {project.domain}
                          </span>
                        </div>

                        <h3 className={`text-lg sm:text-xl font-bold tracking-tight ${
                          isDark ? "text-white" : "text-slate-900"
                        }`}>
                          {project.title}
                        </h3>
                        <p className="text-cyan-500 font-semibold text-xs sm:text-sm mt-0.5">
                          {project.summary}
                        </p>
                      </div>
                    </div>

                    {/* Bullet Points */}
                    <div className="mt-4">
                      <ul className="space-y-2">
                        {project.description.map((point, i) => (
                          <li key={i} className={`flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed ${
                            isDark ? "text-slate-300" : "text-slate-600"
                          }`}>
                            <CheckCircle2 size={15} className="text-cyan-500 flex-shrink-0 mt-0.5" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Web Languages Tech Stack */}
                    <div className={`mt-4 pt-3 border-t flex flex-col gap-2.5 ${
                      isDark ? "border-slate-800/80" : "border-slate-100"
                    }`}>
                      
                      {/* Web Languages Group */}
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className={`inline-flex items-center gap-1 text-[11px] font-mono font-semibold mr-1.5 ${
                          isDark ? "text-cyan-400" : "text-cyan-700"
                        }`}>
                          <Globe size={13} />
                          Web Stack:
                        </span>
                        {project.webLanguages.map((lang) => (
                          <motion.span
                            key={lang}
                            whileHover={{ scale: 1.08, y: -2 }}
                            className={`px-2.5 py-0.5 rounded-lg text-[11px] font-mono border transition-colors cursor-default ${
                              isDark
                                ? "bg-cyan-950/40 text-cyan-300 border-cyan-500/30 hover:border-cyan-400"
                                : "bg-cyan-50 text-cyan-800 border-cyan-200 hover:border-cyan-400 shadow-sm"
                            }`}
                          >
                            {lang}
                          </motion.span>
                        ))}
                      </div>

                      {/* ML Languages Group */}
                      {project.mlLanguages && project.mlLanguages.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className={`inline-flex items-center gap-1 text-[11px] font-mono font-semibold mr-1.5 ${
                            isDark ? "text-indigo-400" : "text-indigo-700"
                          }`}>
                            <BrainCircuit size={13} />
                            ML / AI Stack:
                          </span>
                          {project.mlLanguages.map((ml) => (
                            <motion.span
                              key={ml}
                              whileHover={{ scale: 1.08, y: -2 }}
                              className={`px-2.5 py-0.5 rounded-lg text-[11px] font-mono border transition-colors cursor-default ${
                                isDark
                                  ? "bg-indigo-950/40 text-indigo-300 border-indigo-500/30 hover:border-indigo-400"
                                  : "bg-indigo-50 text-indigo-800 border-indigo-200 hover:border-indigo-400 shadow-sm"
                              }`}
                            >
                              {ml}
                            </motion.span>
                          ))}
                        </div>
                      )}

                    </div>

                    {/* Action Links */}
                    <div className="mt-5 flex items-center gap-3">
                      <motion.a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        whileHover={{ scale: 1.04, y: -2 }}
                        whileTap={{ scale: 0.96 }}
                        transition={{ type: "spring", stiffness: 400, damping: 15 }}
                        className={`py-2 px-4 rounded-xl border flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold transition-all group/btn ${
                          isDark
                            ? "bg-slate-950 border-slate-800 text-white hover:bg-slate-800 hover:border-cyan-500/40"
                            : "bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100 hover:border-slate-300 shadow-sm"
                        }`}
                      >
                        <FaGithub size={15} className="group-hover/btn:rotate-12 transition-transform duration-300" />
                        <span>Source Code</span>
                      </motion.a>

                      {project.live && project.live !== "#" ? (
                        <motion.a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                          whileHover={{ scale: 1.04, y: -2 }}
                          whileTap={{ scale: 0.96 }}
                          transition={{ type: "spring", stiffness: 400, damping: 15 }}
                          className="py-2 px-4 rounded-xl font-semibold text-xs sm:text-sm text-slate-950 bg-gradient-to-r from-cyan-400 to-indigo-400 hover:from-cyan-300 hover:to-indigo-300 flex items-center justify-center gap-1.5 shadow-lg shadow-cyan-500/20 transition-all cursor-pointer"
                        >
                          <span>Live Demo</span>
                          <ExternalLink size={14} />
                        </motion.a>
                      ) : (
                        <div className={`py-2 px-4 rounded-xl border text-center text-xs font-mono ${
                          isDark
                            ? "border-slate-800/60 text-slate-500 bg-slate-950/40"
                            : "border-slate-200 text-slate-400 bg-slate-50"
                        }`}>
                          Demo in Repo
                        </div>
                      )}
                    </div>

                  </div>

                </div>
              </motion.div>
            );
          })}
          </AnimatePresence>
        </div>

      </div>

      {/* ========================================================= */}
      {/* INTERACTIVE FULL-SCREEN PROJECT SCREENSHOT MODAL         */}
      {/* ========================================================= */}
      <AnimatePresence>
        {selectedImg && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
            {/* Dark Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImg(null)}
              className="fixed inset-0 bg-slate-950/90 backdrop-blur-md transition-opacity"
            />

            {/* Modal Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              className={`relative w-full max-w-5xl rounded-3xl p-4 sm:p-6 shadow-2xl border z-10 overflow-hidden ${
                isDark
                  ? "bg-[#0a0f1d] border-cyan-500/40 text-white shadow-cyan-950/60"
                  : "bg-white border-slate-300 text-slate-900 shadow-2xl"
              }`}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400">
                    <Code2 size={18} />
                  </div>
                  <div>
                    <h3 className={`text-base font-bold truncate max-w-md ${
                      isDark ? "text-white" : "text-slate-900"
                    }`}>
                      {selectedImg.title}
                    </h3>
                    <p className={`text-xs font-mono ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                      {selectedImg.domain} • Full Resolution View
                    </p>
                  </div>
                </div>

                {/* Close Button */}
                <button
                  onClick={() => setSelectedImg(null)}
                  className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                    isDark
                      ? "bg-slate-900/80 border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800"
                      : "bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-200"
                  }`}
                >
                  <X size={18} />
                </button>
              </div>

              {/* Full Screenshot View Frame */}
              <div className={`relative rounded-2xl overflow-hidden border shadow-2xl flex items-center justify-center p-1 sm:p-2 ${
                isDark ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-100"
              }`}>
                <img
                  src={selectedImg.image}
                  alt={selectedImg.title}
                  className="w-full h-auto max-h-[75vh] object-contain rounded-xl shadow-lg"
                />
              </div>

              {/* Modal Footer */}
              <div className="mt-3.5 pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2 font-mono text-cyan-400">
                  <Sparkles size={14} />
                  <span>Full-Stack & Machine Learning Project</span>
                </div>

                <div className="flex items-center gap-2.5">
                  {selectedImg.live && selectedImg.live !== "#" && (
                    <a
                      href={selectedImg.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-indigo-400 hover:from-cyan-300 hover:to-indigo-300 shadow-md transition-all"
                    >
                      <span>Open Live Website</span>
                      <ExternalLink size={13} />
                    </a>
                  )}

                  <button
                    onClick={() => setSelectedImg(null)}
                    className="px-4 py-2 rounded-xl border font-semibold text-slate-300 bg-slate-900 border-slate-800 hover:bg-slate-800 transition-all cursor-pointer"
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

export default Projects;
