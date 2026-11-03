import React, { useEffect, useState } from "react";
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
  Pill,
  Droplets,
  Activity,
  ShieldCheck,
} from "lucide-react";
import { FaGithub, FaReact, FaPython, FaNodeJs } from "react-icons/fa";
import { SiMongodb, SiStreamlit, SiScikitlearn, SiPandas } from "react-icons/si";
import { useTheme } from "../context/ThemeContext";
import FlipCard from "./FlipCard";
import { stopFlip } from "./flipUtils";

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
    period: "Dec 2025 – Apr 2026",
    categoryType: "web", // also matches "ml" due to dual nature
    domain: "Full-Stack Web & AI Development",
    summary: "Full-stack employment portal featuring automated resume screening, intelligent candidate ranking, and streamlined interview management.",
    image: "/Images/Job%20Portal.png",
    icon: Code2,
    description: [
      "Developed a full-stack MERN application automating end-to-end recruitment, applicant tracking, and scheduling.",
      "Integrated a Python NLP engine computing semantic similarity vectors to rank candidate resumes against job specifications.",
      "Implemented secure role-based access control (JWT), in-browser resume builder with dynamic PDF export, and real-time email alerts.",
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
    period: "Oct 2025 – Dec 2025",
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
  {
    id: 3,
    title: "Medical Shop - Client Portal",
    badge: "MERN Stack",
    period: "Jun 2026 – Sep 2026",
    categoryType: "web",
    domain: "Full-Stack Web Development",
    summary: "Customer-facing portal of the Medical Shop platform where users sign in and work with the medicine catalogue.",
    // NOTE: add this screenshot to public/Images/ (or change the file name here)
    image: "src/assets/Medical Shop Client.png",
    icon: Pill,
    description: [
      "Developed the user (client) portal of a medical shop platform, connected to a shared Node.js / MongoDB back end.",
      "Implemented secure user authentication and database-driven workflows through REST APIs.",
      "Built a responsive React interface, deployed on Vercel alongside a separate Admin portal.",
    ],
    webLanguages: ["React.js", "Node.js", "Express.js", "MongoDB", "REST API", "Authentication"],
    mlLanguages: [],
    github: "https://github.com/pandikarthi567-commits/Medical-Shop",
    live: "https://medical-shop-client.vercel.app/",
  },
  {
    id: 4,
    title: "Medical Shop - Admin Portal",
    badge: "MERN Stack",
    period: "Jun 2026 – Sep 2026",
    categoryType: "web",
    domain: "Full-Stack Web Development",
    summary: "Admin dashboard of the Medical Shop platform for managing medicines, inventory, and users.",
    // NOTE: add this screenshot to public/Images/ (or change the file name here)
    image: "src/assets/Medical Admin.png",
    icon: ShieldCheck,
    description: [
      "Developed a separate Admin portal for medicine and user management in the medical shop platform.",
      "Implemented product management and inventory operations backed by database-driven workflows.",
      "Secured the admin area with a dedicated admin login and authentication, deployed on Vercel.",
    ],
    webLanguages: ["React.js", "Node.js", "Express.js", "MongoDB", "REST API", "Admin Authentication"],
    mlLanguages: [],
    github: "https://github.com/pandikarthi567-commits/Medical-Shop",
    live: "https://medical-shop-admin-six.vercel.app/admin/login",
  },
  {
    id: 5,
    title: "Real-Time Biomechanical Analysis",
    badge: "Python & Computer Vision",
    period: "Aug 2026 – Sep 2026",
    categoryType: "ml",
    domain: "Computer Vision & Movement Analytics",
    summary: "Real-time system that tracks body landmarks from live video and estimates joint angles for movement analysis.",
    // NOTE: add this screenshot to public/Images/ (or change the file name here)
    image: "src/assets/Real.png",
    icon: Activity,
    description: [
      "Developed a real-time system to track human body landmarks and estimate joint angles from live video.",
      "Implemented biomechanical metrics for movement analysis using pose estimation.",
      "Added real-time FPS and inference-latency monitoring to measure and tune performance.",
    ],
    webLanguages: [],
    mlLanguages: ["Python 3", "Computer Vision", "Pose Estimation", "Real-Time Video Processing", "Joint Angle Estimation"],
    github: "https://github.com/pandikarthi567-commits/Real_time_biomechanical_analysis", // add the GitHub link here when the repo is ready
    live: "#",
  },
  {
    id: 6,
    title: "Blood Bank Management System",
    badge: "React + PHP + MySQL",
    period: "Jul 2026 – Sep 2026",
    categoryType: "web",
    domain: "Full-Stack Web Development",
    summary: "Role-based blood bank platform covering donors, blood testing, inventory, hospital requests, and blood issuance.",
    // NOTE: add this screenshot to public/Images/ (or change the file name here)
    image: "src/assets/Blood Management.png",
    icon: Droplets,
    description: [
      "Developed a role-based blood bank platform for donor management, blood testing, inventory, hospital requests, and blood issuance.",
      "Implemented blood compatibility checks and expiry tracking to keep stock safe and usable.",
      "Built dashboards, reporting, authentication, and audit logging for every critical action.",
    ],
    webLanguages: ["React.js", "Vite", "Tailwind CSS", "PHP", "REST API", "MySQL"],
    mlLanguages: [],
    github: "https://github.com/pandikarthi567-commits/Blood-Management",
    live: "https://bloodmanagement-123.vercel.app/login",
  },
];

// true on phones - used to switch to a taller card so the details fit
function useIsNarrow(breakpoint = 768) {
  const [narrow, setNarrow] = useState(() => typeof window !== "undefined" && window.innerWidth < breakpoint);
  useEffect(() => {
    const onResize = () => setNarrow(window.innerWidth < breakpoint);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [breakpoint]);
  return narrow;
}

function ProjectFlipCard({ project, isDark, onFullView }) {
  const narrow = useIsNarrow();
  const ProjectIcon = project.icon || Code2;
  const chip = (cls) => `px-2 py-0.5 rounded-lg text-[10.5px] font-mono border ${cls}`;
  const webCls = isDark ? "bg-cyan-950/40 text-cyan-300 border-cyan-500/30" : "bg-cyan-50 text-cyan-800 border-cyan-200";
  const mlCls = isDark ? "bg-indigo-950/40 text-indigo-300 border-indigo-500/30" : "bg-indigo-50 text-indigo-800 border-indigo-200";

  return (
    <FlipCard
      width={768}
      height={narrow ? 780 : 410}
      radius={24}
      background={isDark ? "#0b1324" : "#ffffff"}
      color={isDark ? "#f1f5f9" : "#0f172a"}
      shadowOpacity={isDark ? 0.5 : 0.15}
      ariaLabel={`${project.title} - flip for details`}
      front={
        <div className={`h-full w-full flex flex-col rounded-3xl border overflow-hidden ${
          isDark ? "border-slate-800 bg-[#050811]" : "border-slate-200 bg-slate-100"
        }`}>
          {/* browser bar */}
          <div className={`h-8 shrink-0 px-3 flex items-center gap-1.5 border-b ${
            isDark ? "bg-slate-950/90 border-slate-800" : "bg-slate-200/80 border-slate-300"
          }`}>
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
          </div>

          {/* screenshot + title only */}
          <div className="relative flex-1 min-h-0 bg-slate-950">
            {/* fallback icon - visible only if the screenshot is missing */}
            <div className="absolute inset-0 flex items-center justify-center text-cyan-500/30">
              <ProjectIcon size={96} />
            </div>
            <img
              src={project.image}
              alt={project.title}
              draggable={false}
              loading="lazy"
              onError={(e) => { e.currentTarget.style.display = "none"; }}
              className={`relative w-full h-full ${narrow ? "object-contain" : "object-cover object-top"}`}
            />
            <div className="absolute inset-x-0 bottom-0 px-6 pb-5 pt-20 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent">
              <h3 className="text-xl sm:text-2xl font-bold text-white leading-tight">{project.title}</h3>
              <span className="text-[11px] font-mono text-cyan-400">Click or drag to flip for details &rarr;</span>
            </div>
          </div>
        </div>
      }
      back={
        <div className={`h-full w-full p-6 rounded-3xl border flex gap-5 ${narrow ? "flex-col" : "flex-row"} ${
          isDark
            ? "border-cyan-500/30 bg-gradient-to-b from-cyan-500/10 via-transparent to-indigo-500/10"
            : "border-cyan-300 bg-cyan-50/50"
        }`}>
          {/* LEFT: title, summary, bullet points (all visible, no scrolling) */}
          <div className="flex-1 min-w-0 flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`px-2.5 py-0.5 rounded-full border text-[11px] font-mono ${
                isDark ? "bg-cyan-950/60 border-cyan-500/30 text-cyan-300" : "bg-cyan-50 border-cyan-200 text-cyan-700 font-semibold"
              }`}>{project.badge}</span>
              <span className={`px-2.5 py-0.5 rounded-full border text-[11px] font-mono ${
                isDark ? "bg-emerald-950/60 border-emerald-500/30 text-emerald-400" : "bg-emerald-50 border-emerald-200 text-emerald-700 font-semibold"
              }`}>{project.domain}</span>
              {project.period && (
                <span className={`px-2.5 py-0.5 rounded-full border text-[11px] font-mono ${
                  isDark ? "bg-slate-900/70 border-slate-700 text-slate-300" : "bg-white border-slate-300 text-slate-600 font-semibold"
                }`}>{project.period}</span>
              )}
            </div>

            <div>
              <h3 className={`text-lg font-bold leading-snug ${isDark ? "text-white" : "text-slate-900"}`}>{project.title}</h3>
              <p className="text-cyan-500 font-semibold text-xs leading-snug mt-1">{project.summary}</p>
            </div>

            <ul className="space-y-2">
              {project.description.map((point, i) => (
                <li key={i} className={`flex items-start gap-2 text-xs leading-snug ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                  <CheckCircle2 size={14} className="text-cyan-500 shrink-0 mt-px" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT: tech stack + buttons */}
          <div className={`flex flex-col justify-between gap-4 ${
            narrow ? "" : `w-[300px] shrink-0 border-l pl-5 ${isDark ? "border-slate-800" : "border-slate-200"}`
          }`}>
            <div className="flex flex-col gap-3">
              {project.webLanguages?.length > 0 && (
                <div>
                  <span className={`inline-flex items-center gap-1 text-[11px] font-mono font-semibold mb-1.5 ${isDark ? "text-cyan-400" : "text-cyan-700"}`}>
                    <Globe size={12} /> Web Stack
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {project.webLanguages.map((l) => <span key={l} className={chip(webCls)}>{l}</span>)}
                  </div>
                </div>
              )}
              {project.mlLanguages?.length > 0 && (
                <div>
                  <span className={`inline-flex items-center gap-1 text-[11px] font-mono font-semibold mb-1.5 ${isDark ? "text-indigo-400" : "text-indigo-700"}`}>
                    <BrainCircuit size={12} /> ML / AI Stack
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {project.mlLanguages.map((l) => <span key={l} className={chip(mlCls)}>{l}</span>)}
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  {...stopFlip}
                  className={`py-2 px-3 rounded-xl border flex items-center gap-1.5 text-xs font-semibold ${
                    isDark ? "bg-slate-950 border-slate-700 text-white hover:border-cyan-500/50" : "bg-white border-slate-300 text-slate-800"
                  }`}
                >
                  <FaGithub size={14} /> Source Code
                </a>
              )}
              {project.live && project.live !== "#" && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  {...stopFlip}
                  className="py-2 px-3 rounded-xl flex items-center gap-1.5 text-xs font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-indigo-400"
                >
                  Live Demo <ExternalLink size={13} />
                </a>
              )}
              {/* optional second live link (e.g. Admin portal) */}
              {project.adminLive && (
                <a
                  href={project.adminLive}
                  target="_blank"
                  rel="noreferrer"
                  {...stopFlip}
                  className={`py-2 px-3 rounded-xl border flex items-center gap-1.5 text-xs font-semibold ${
                    isDark ? "bg-slate-950 border-indigo-500/40 text-indigo-300 hover:border-indigo-400" : "bg-white border-indigo-300 text-indigo-700"
                  }`}
                >
                  <ShieldCheck size={13} /> Admin Portal
                </a>
              )}
              <button
                type="button"
                title="Full screenshot"
                {...stopFlip}
                onClick={(e) => { e.stopPropagation(); onFullView(); }}
                className={`p-2 rounded-xl border cursor-pointer ${
                  isDark ? "bg-slate-950 border-slate-700 text-cyan-400" : "bg-white border-slate-300 text-cyan-600"
                }`}
              >
                <Maximize2 size={14} />
              </button>
            </div>
          </div>
        </div>
      }
    />
  );
}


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

        {/* Projects Flip Cards */}
        <div className="flex flex-wrap justify-center gap-10 min-h-[400px]">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 25, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.98 }}
                transition={{ duration: 0.4 }}
                className="max-w-full"
              >
                <ProjectFlipCard
                  project={project}
                  isDark={isDark}
                  onFullView={() => setSelectedImg(project)}
                />
              </motion.div>
            ))}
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