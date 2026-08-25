<<<<<<< HEAD
import {
  GitBranch,
  ExternalLink,
  CheckCircle,
} from "lucide-react";
=======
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
>>>>>>> a0deadb (feat: initialize project structure with core components, theme context, and asset files)

const projects = [
  {
    id: 1,
<<<<<<< HEAD

    title: "Job Portal With Resume Screening Service",

    description: [
      "Developed a full-stack MERN web application to automate job posting, resume screening and interview scheduling.",

      "Integrated a Python-based NLP system to rank candidates using similarity scoring.",

      "Implemented role-based authentication, resume builder with PDF generation, and email notifications.",
    ],

    tech: [
      "React",
      "Node.js",
      "MongoDB",
      "Python",
    ],

    github:
      "https://github.com/23aucs032-spec/Job-Portal",

    live: "#",

    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 2,

    title: "Machine Learning App",

    description: [
      "Streamlit based machine learning prediction web application with real-time output.",

      "Developed a Python-based web application using Streamlit for real-time predictions.",

      "Integrated a pre-trained machine learning model with preprocessing for accurate results.",

      "Designed a modern and interactive UI for better user experience.",
    ],

    tech: [
      "Python",
      "Streamlit",
      "Pandas",
      "ML",
    ],

    github:
      "https://github.com/pandikarthi567-commits/Streamlit-app",

    live:
      "https://machinelearningmodel1.streamlit.app/",

    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop",
=======
    title: "Job Portal With AI Resume Screening",
    subtitle: "MERN Stack + Python NLP System",
    category: "Full Stack Web App & AI",
    badge: "Featured Capstone",
    description: [
      "Architected an end-to-end full-stack MERN application for recruiters and job seekers with role-based JWT authentication.",
      "Integrated Python Natural Language Processing (NLP) pipeline to parse resumes and compute similarity scores against job requirements.",
      "Created an interactive in-browser resume builder tool with dynamic PDF export and automated email status notifications.",
      "Implemented recruiter dashboards with candidate ranking metrics and applicant management.",
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Python NLP", "Tailwind CSS"],
    github: "https://github.com/23aucs032-spec/Job-Portal",
    live: null,
    darkPreview: "from-cyan-900/40 via-blue-900/30 to-indigo-900/40",
    lightPreview: "from-cyan-50/90 via-sky-50 to-indigo-50/80",
    icon: <Briefcase className="text-cyan-500" size={28} />,
  },
  {
    id: 2,
    title: "Machine Learning Prediction Web App",
    subtitle: "Real-time Python & Streamlit Application",
    category: "Machine Learning & Data Science",
    badge: "Live Deployment",
    description: [
      "Built an interactive real-time prediction engine using Streamlit and Scikit-Learn algorithms.",
      "Engineered automated preprocessing pipelines using Pandas and NumPy to clean and normalize input feature vectors.",
      "Designed responsive visual controls for testing parameter permutations and generating instant model predictions.",
      "Deployed the live production application accessible worldwide on Streamlit Cloud.",
    ],
    tech: ["Python", "Streamlit", "Pandas", "Scikit-Learn", "NumPy", "Data Analytics"],
    github: "https://github.com/pandikarthi567-commits/Streamlit-app",
    live: "https://machinelearningmodel1.streamlit.app/",
    darkPreview: "from-indigo-900/40 via-purple-900/30 to-cyan-900/40",
    lightPreview: "from-indigo-50/90 via-purple-50 to-cyan-50/80",
    icon: <Bot className="text-indigo-500" size={28} />,
>>>>>>> a0deadb (feat: initialize project structure with core components, theme context, and asset files)
  },
];

function Projects() {
<<<<<<< HEAD
  return (
    <section
      id="projects"
      className="max-w-7xl mx-auto px-6 py-24"
    >

      {/* Heading */}
      <div className="text-center mb-20">

        <p className="text-cyan-400 uppercase tracking-[5px] text-sm mb-4">
          Portfolio
        </p>

        <h2 className="text-5xl md:text-6xl font-black text-white">
          Featured Projects
        </h2>

        <div className="w-28 h-0.5 bg-cyan-400 mx-auto mt-5 rounded-full" />

      </div>

      {/* Projects */}
      <div className="flex flex-col gap-14">

        {projects.map((project, index) => (

          <div
            key={project.id}
            className="
              group
              relative
              rounded-4xl
              p-px
              bg-linear-to-r
              from-cyan-500/40
              to-purple-500/30
              hover:from-cyan-400
              hover:to-cyan-300
              transition-all
              duration-700
              hover:-translate-y-2
            "
          >

            {/* Main Card */}
            <div
              className="
                relative
                grid
                lg:grid-cols-2
                gap-10
                items-center
                bg-[#0b0f19]/95
                backdrop-blur-xl
                rounded-4xl
                overflow-hidden
                p-6
                md:p-10
              "
            >

              {/* Hover Glow */}
              <div
                className="
                  absolute
                  inset-0
                  opacity-0
                  group-hover:opacity-100
                  transition
                  duration-700
                  bg-linear-to-r
                  from-cyan-500/5
                  to-purple-500/5
                "
              />

              {/* LEFT IMAGE */}
              <div className="relative overflow-hidden rounded-3xl">

                <div className="absolute inset-0 bg-cyan-500/20 blur-3xl opacity-20 group-hover:opacity-40 transition duration-700" />

                <img
                  src={project.image}
                  alt={project.title}
                  className={`
                    relative
                    z-10
                    w-full
                    h-80
                    object-cover
                    rounded-3xl
                    transition-all
                    duration-700
                    group-hover:scale-105
                    ${
                      index % 2 === 0
                        ? "-rotate-2"
                        : "rotate-2"
                    }
                  `}
                />

              </div>

              {/* RIGHT CONTENT */}
              <div className="relative z-10">

                <p className="text-cyan-400 uppercase tracking-[4px] text-sm mb-4">
                  Case Study
                </p>

                <h3 className="text-4xl font-bold text-white mb-8 leading-tight">
                  {project.title}
                </h3>

                {/* DESCRIPTION */}
                <ul className="space-y-5 mb-8">

                  {project.description.map((point, i) => (

                    <li
                      key={i}
                      className="
                        flex
                        items-start
                        gap-4
                        text-gray-300
                        leading-8
                        group/item
                      "
                    >

                      <CheckCircle
                        size={20}
                        className="
                          text-cyan-400
                          mt-1
                          min-w-5
                          group-hover/item:scale-110
                          transition
                        "
                      />

                      <span className="group-hover/item:text-white transition">
                        {point}
                      </span>

                    </li>

                  ))}

                </ul>

                {/* TECH STACK */}
                <div className="flex flex-wrap gap-3 mb-8">

                  {project.tech.map((tech, i) => (

                    <span
                      key={i}
                      className="
                        px-4
                        py-2
                        rounded-full
                        bg-cyan-500/10
                        border
                        border-cyan-400/20
                        text-cyan-300
                        text-sm
                        hover:bg-cyan-500/20
                        hover:scale-105
                        transition-all
                        duration-300
                      "
                    >
                      {tech}
                    </span>

                  ))}

                </div>

                {/* BUTTONS */}
                <div className="flex flex-wrap gap-5">

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="
                      flex
                      items-center
                      gap-2
                      px-6
                      py-3
                      rounded-full
                      bg-white
                      text-black
                      font-semibold
                      hover:scale-105
                      transition-all
                      duration-300
                    "
                  >

                    <GitBranch size={18} />

                    GitHub

                  </a>

                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="
                      flex
                      items-center
                      gap-2
                      px-6
                      py-3
                      rounded-full
                      border
                      border-white/20
                      text-white
                      hover:bg-white
                      hover:text-black
                      transition-all
                      duration-300
                    "
                  >

                    <ExternalLink size={18} />

                    Live Demo

                  </a>

                </div>

              </div>

            </div>

          </div>

        ))}

      </div>

=======
  const { isDark } = useTheme();

  return (
    <section
      id="projects"
      className="relative py-24 sm:py-32 px-4 sm:px-6 md:px-10 lg:px-16 overflow-hidden"
    >
      {/* Ambient background glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-[150px] pointer-events-none" />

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
            <span>PORTFOLIO SHOWCASE</span>
          </div>
          <h2 className={`text-3xl sm:text-5xl font-extrabold tracking-tight ${
            isDark ? "text-white" : "text-slate-900"
          }`}>
            Featured <span className="bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-indigo-500 mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* Projects List */}
        <div className="flex flex-col gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8, scale: 1.008 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              viewport={{ once: true, margin: "-60px" }}
              className={`relative rounded-3xl p-[1px] transition-all duration-500 group shadow-2xl ${
                isDark
                  ? "bg-gradient-to-br from-cyan-500/30 via-slate-800 to-indigo-500/30 hover:from-cyan-400 hover:to-indigo-400"
                  : "bg-gradient-to-br from-cyan-300/40 via-slate-200 to-indigo-300/40 hover:from-cyan-400 hover:to-indigo-400 shadow-slate-200"
              }`}
            >
              {/* Backlight glow on card hover */}
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/20 via-indigo-500/20 to-purple-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className={`relative rounded-3xl backdrop-blur-2xl p-6 sm:p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center overflow-hidden z-10 ${
                isDark ? "bg-[#0b0f19]/95" : "bg-white shadow-[0_20px_50px_rgba(0,0,0,0.06)]"
              }`}>
                
                {/* Left Visual Preview Frame (5 cols) */}
                <div className="lg:col-span-5 relative">
                  <div className={`relative w-full h-64 sm:h-80 rounded-2xl bg-gradient-to-br ${
                    isDark ? project.darkPreview : project.lightPreview
                  } border p-6 flex flex-col justify-between overflow-hidden shadow-inner group-hover:scale-[1.02] transition-transform duration-500 ${
                    isDark ? "border-slate-700/80" : "border-slate-200/90 shadow-sm"
                  }`}>
                    
                    {/* Top pill inside card */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-400/80" />
                        <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
                        <div className="w-3 h-3 rounded-full bg-green-400/80" />
                      </div>
                      <span className={`px-2.5 py-1 rounded-md text-[10px] font-mono border ${
                        isDark
                          ? "bg-slate-950/80 text-cyan-300 border-slate-800"
                          : "bg-white/90 text-cyan-700 border-slate-200 font-semibold shadow-sm"
                      }`}>
                        {project.category}
                      </span>
                    </div>

                    {/* Center Icon Graphic */}
                    <div className="flex flex-col items-center justify-center my-auto text-center">
                      <motion.div
                        whileHover={{ scale: 1.18, rotate: 6 }}
                        transition={{ type: "spring", stiffness: 300 }}
                        className={`w-20 h-20 rounded-2xl border shadow-md flex items-center justify-center mb-3 group-hover:scale-110 transition-transform ${
                          isDark
                            ? "bg-slate-950/90 border-cyan-500/30"
                            : "bg-white border-slate-200 shadow-sm"
                        }`}
                      >
                        {project.icon}
                      </motion.div>
                      <h4 className={`text-lg font-bold tracking-tight ${
                        isDark ? "text-white" : "text-slate-900"
                      }`}>
                        {project.title}
                      </h4>
                      <p className={`text-xs font-mono mt-1 ${
                        isDark ? "text-cyan-300/80" : "text-cyan-700 font-medium"
                      }`}>
                        {project.subtitle}
                      </p>
                    </div>

                    {/* Bottom Status */}
                    <div className={`flex items-center justify-between pt-3 border-t text-[11px] font-mono ${
                      isDark ? "border-slate-700/40 text-slate-400" : "border-slate-200 text-slate-500"
                    }`}>
                      <span className="flex items-center gap-1.5 text-cyan-500 font-medium">
                        <Code2 size={13} />
                        Production Code
                      </span>
                      <span className={`font-semibold ${isDark ? "text-slate-300" : "text-slate-700"}`}>
                        {project.badge}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Project Details (7 cols) */}
                <div className="lg:col-span-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                        isDark
                          ? "bg-cyan-500/10 border-cyan-400/30 text-cyan-300"
                          : "bg-cyan-50 border-cyan-200 text-cyan-700"
                      }`}>
                        {project.badge}
                      </span>
                      <span className={`text-xs font-mono ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                        {project.category}
                      </span>
                    </div>

                    <h3 className={`text-2xl sm:text-3xl font-extrabold mb-4 tracking-tight ${
                      isDark ? "text-white" : "text-slate-900"
                    }`}>
                      {project.title}
                    </h3>

                    {/* Bullet Points */}
                    <ul className="space-y-3 mb-6">
                      {project.description.map((point, i) => (
                        <li key={i} className={`flex items-start gap-3 text-xs sm:text-sm leading-relaxed ${
                          isDark ? "text-slate-300" : "text-slate-600"
                        }`}>
                          <CheckCircle2 size={16} className="text-cyan-500 flex-shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech Pills with Micro-interaction */}
                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.tech.map((t) => (
                        <motion.span
                          key={t}
                          whileHover={{ scale: 1.12, y: -3 }}
                          transition={{ duration: 0.2 }}
                          className={`px-3 py-1 rounded-xl text-xs font-mono border transition-colors cursor-default ${
                            isDark
                              ? "bg-slate-900 border-slate-800 hover:border-cyan-400/50 hover:text-cyan-300 text-slate-300 hover:shadow-[0_0_12px_rgba(6,182,212,0.2)]"
                              : "bg-slate-50 border-slate-200 hover:border-cyan-400 text-slate-700 hover:text-cyan-700 shadow-sm hover:shadow"
                          }`}
                        >
                          {t}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className={`flex flex-wrap items-center gap-4 pt-4 border-t ${
                    isDark ? "border-slate-800/80" : "border-slate-100"
                  }`}>
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      whileHover={{ scale: 1.06, y: -2 }}
                      whileTap={{ scale: 0.94 }}
                      transition={{ type: "spring", stiffness: 400, damping: 15 }}
                      className={`group inline-flex items-center gap-2 px-6 py-2.5 rounded-full font-semibold text-xs sm:text-sm shadow-md transition-all duration-300 cursor-pointer ${
                        isDark
                          ? "text-white bg-slate-950/50 hover:bg-slate-900 border border-slate-700 hover:border-cyan-400/60 hover:shadow-[0_0_20px_rgba(6,182,212,0.25)]"
                          : "text-slate-900 bg-white hover:bg-slate-50 border border-slate-300 shadow-sm hover:shadow-md"
                      }`}
                    >
                      <FaGithub size={16} className={`${isDark ? "text-slate-300" : "text-slate-700"} group-hover:rotate-12 transition-transform duration-300`} />
                      <span>Source Code</span>
                    </motion.a>

                    {project.live && (
                      <motion.a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        whileHover={{ scale: 1.06, y: -2 }}
                        whileTap={{ scale: 0.94 }}
                        transition={{ type: "spring", stiffness: 400, damping: 15 }}
                        className="group inline-flex items-center gap-2 px-6 py-2.5 rounded-full font-bold text-xs sm:text-sm text-slate-950 bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400 hover:from-cyan-300 hover:to-indigo-300 shadow-lg shadow-cyan-500/25 btn-glow-pulse animate-shimmer transition-all duration-300 cursor-pointer overflow-hidden"
                      >
                        <ExternalLink size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        <span className="relative z-10 font-bold">Live Demo</span>
                      </motion.a>
                    )}
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
>>>>>>> a0deadb (feat: initialize project structure with core components, theme context, and asset files)
    </section>
  );
}

export default Projects;