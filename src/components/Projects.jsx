import React from "react";
import { motion } from "framer-motion";
import {
  ExternalLink,
  CheckCircle2,
  Sparkles,
  FolderKanban,
  Code2,
  Layers,
  Bot,
  Briefcase,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { useTheme } from "../context/ThemeContext";

const projects = [
  {
    id: 1,
    title: "Job Portal With Resume Screening Service",
    badge: "MERN + AI / NLP",
    category: "Full Stack & Machine Learning",
    summary: "Full-stack employment portal featuring automated resume screening, intelligent candidate ranking, and streamlined interview management.",
    description: [
      "Developed a full-stack MERN application automating end-to-end recruitment, applicant tracking, and scheduling.",
      "Integrated a Python NLP engine computing semantic similarity vectors to rank candidate resumes against job specifications.",
      "Engineered secure role-based access control (JWT), in-browser resume builder with dynamic PDF export, and real-time email alerts.",
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Python NLP", "Tailwind CSS", "JWT"],
    github: "https://github.com/23aucs032-spec/Job-Portal",
    live: "#",
    gradient: "from-cyan-500/20 via-slate-900 to-slate-950",
  },
  {
    id: 2,
    title: "Machine Learning Prediction App",
    badge: "Python & Streamlit",
    category: "Machine Learning & Analytics",
    summary: "Interactive data science dashboard with trained ML classification algorithms, EDA pipelines, and live real-time inference.",
    description: [
      "Built an intuitive web application providing interactive machine learning model inference and predictive analytics.",
      "Implemented comprehensive data preprocessing pipelines, exploratory data analysis (EDA), and data visualizations.",
      "Deployed multi-model benchmarking comparisons and parameter tuning directly within the Streamlit ecosystem.",
    ],
    tech: ["Python", "Streamlit", "Scikit-Learn", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
    github: "https://github.com/23aucs032-spec/MACHINE-LEARNING-APP",
    live: "#",
    gradient: "from-indigo-500/20 via-slate-900 to-slate-950",
  },
  {
    id: 3,
    title: "KVS School Management System",
    badge: "Academic ERP",
    category: "Web & Database Architecture",
    summary: "Comprehensive academic management portal streamlining student records, attendance tracking, and administrative grading workflows.",
    description: [
      "Engineered a database-driven institutional management platform supporting student lifecycle administration.",
      "Designed relational MySQL schemas, automated report generation, and modular role-based administration dashboards.",
      "Optimized query performance and enforced input validation for mission-critical institutional record integrity.",
    ],
    tech: ["PHP", "MySQL", "JavaScript", "HTML5", "CSS3", "Apache Tomcat", "Bootstrap"],
    github: "https://github.com/23aucs032-spec/KVS-SCHOOL",
    live: "#",
    gradient: "from-purple-500/20 via-slate-900 to-slate-950",
  },
  {
    id: 4,
    title: "Portfolio & Engineering Showcase",
    badge: "Modern React",
    category: "Frontend & UI/UX Design",
    summary: "Modern, high-performance developer portfolio built with responsive animations, theme customization, and glassmorphic styling.",
    description: [
      "Designed a responsive executive portfolio utilizing React, Tailwind CSS v4, and fluid Framer Motion micro-animations.",
      "Integrated seamless Dark/Light theme modes, interactive custom cursor follower physics, and performance optimizations.",
      "Implemented modular component design architecture ensuring clean code structure and rapid maintainability.",
    ],
    tech: ["React.js", "Tailwind CSS v4", "Framer Motion", "Vite", "Lucide Icons"],
    github: "https://github.com/pandikarthi567-commits/My-Portfolio",
    live: "https://my-portfolio-karthik-p.vercel.app/",
    gradient: "from-emerald-500/20 via-slate-900 to-slate-950",
  },
];

function Projects() {
  const { isDark } = useTheme();

  return (
    <section
      id="projects"
      className="relative py-24 sm:py-32 px-4 sm:px-6 md:px-10 lg:px-16 overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-indigo-600/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16 sm:mb-20"
        >
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-mono mb-3 ${
            isDark
              ? "bg-cyan-950/60 border-cyan-500/30 text-cyan-300"
              : "bg-cyan-50 border-cyan-200 text-cyan-700 font-semibold"
          }`}>
            <FolderKanban size={12} />
            <span>FEATURED CASE STUDIES</span>
          </div>
          <h2 className={`text-3xl sm:text-5xl font-extrabold tracking-tight ${
            isDark ? "text-white" : "text-slate-900"
          }`}>
            Featured <span className="bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-indigo-500 mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, scale: 1.008 }}
              className={`relative rounded-3xl p-6 sm:p-8 md:p-9 border backdrop-blur-xl flex flex-col justify-between transition-all duration-300 shadow-xl group ${
                isDark
                  ? "bg-gradient-to-b from-[#0e1628]/95 via-slate-900/80 to-[#070b14]/90 border-slate-800 hover:border-cyan-500/40"
                  : "bg-white border-slate-200 shadow-[0_20px_50px_rgba(0,0,0,0.06)] hover:border-cyan-400/60 hover:shadow-[0_25px_60px_rgba(6,182,212,0.12)]"
              }`}
            >
              {/* Backlight Ambient Glow */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="relative z-10 flex flex-col justify-between h-full">
                <div>
                  {/* Category & Badge */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className={`text-xs font-mono font-medium ${
                      isDark ? "text-cyan-400" : "text-cyan-700 font-semibold"
                    }`}>
                      {project.category}
                    </span>
                    <span className={`px-3 py-0.5 rounded-full border text-[11px] font-mono font-medium shadow-sm ${
                      isDark
                        ? "bg-cyan-950/70 border-cyan-500/30 text-cyan-300"
                        : "bg-cyan-50 border-cyan-200 text-cyan-800 font-semibold"
                    }`}>
                      {project.badge}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className={`text-xl sm:text-2xl font-bold mb-3 tracking-tight group-hover:text-cyan-400 transition-colors ${
                    isDark ? "text-white" : "text-slate-900"
                  }`}>
                    {project.title}
                  </h3>

                  {/* Summary */}
                  <p className={`text-xs sm:text-sm leading-relaxed mb-5 ${
                    isDark ? "text-slate-300" : "text-slate-600"
                  }`}>
                    {project.summary}
                  </p>

                  {/* Bullets */}
                  <ul className="space-y-2 mb-6">
                    {project.description.map((point, i) => (
                      <li key={i} className={`flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed ${
                        isDark ? "text-slate-400" : "text-slate-600"
                      }`}>
                        <CheckCircle2 size={15} className="text-cyan-500 flex-shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack & Action Links */}
                <div>
                  {/* Technologies */}
                  <div className={`pt-4 border-t flex flex-wrap gap-1.5 mb-6 ${
                    isDark ? "border-slate-800/80" : "border-slate-100"
                  }`}>
                    {project.tech.map((t) => (
                      <motion.span
                        key={t}
                        whileHover={{ scale: 1.08, y: -2 }}
                        className={`px-2.5 py-1 rounded-lg text-xs font-mono border transition-colors cursor-default ${
                          isDark
                            ? "bg-slate-950/80 hover:bg-slate-900 text-slate-300 hover:text-cyan-300 border-slate-800 hover:border-cyan-500/40"
                            : "bg-slate-50 hover:bg-white text-slate-700 hover:text-cyan-700 border-slate-200 hover:border-cyan-400 shadow-sm"
                        }`}
                      >
                        {t}
                      </motion.span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-3">
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ type: "spring", stiffness: 400, damping: 15 }}
                      className={`flex-1 py-2.5 px-4 rounded-xl border flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold transition-all group/btn ${
                        isDark
                          ? "bg-slate-950 border-slate-800 text-white hover:bg-slate-800 hover:border-cyan-500/40"
                          : "bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100 hover:border-slate-300 shadow-sm"
                      }`}
                    >
                      <FaGithub size={16} className="group-hover/btn:rotate-12 transition-transform duration-300" />
                      <span>Source Code</span>
                    </motion.a>

                    {project.live && project.live !== "#" ? (
                      <motion.a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ type: "spring", stiffness: 400, damping: 15 }}
                        className="flex-1 py-2.5 px-4 rounded-xl font-semibold text-xs sm:text-sm text-slate-950 bg-gradient-to-r from-cyan-400 to-indigo-400 hover:from-cyan-300 hover:to-indigo-300 flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 transition-all cursor-pointer"
                      >
                        <span>Live Demo</span>
                        <ExternalLink size={15} />
                      </motion.a>
                    ) : (
                      <div className={`flex-1 py-2.5 px-4 rounded-xl border text-center text-xs font-mono ${
                        isDark
                          ? "border-slate-800/60 text-slate-500 bg-slate-950/40"
                          : "border-slate-200 text-slate-400 bg-slate-50"
                      }`}>
                        Demo In Repo
                      </div>
                    )}
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;