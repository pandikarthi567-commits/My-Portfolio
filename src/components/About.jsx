import React from "react";
import { motion } from "framer-motion";
import {
  Download,
  Code2,
  Server,
  Database,
  BrainCircuit,
  GraduationCap,
  Briefcase,
  MapPin,
  Mail,
  Sparkles,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useTheme } from "../context/ThemeContext";
import ResumePDF from "../assets/KARTHIK RESUME.pdf";
const ProfileImg = "/PROFILE.png";

// Safe clsx helper to prevent any runtime ReferenceError
const clsx = (...classes) => classes.flat().filter(Boolean).join(" ");

function About() {
  const { isDark } = useTheme();

  const domains = [
    {
      title: "Frontend Engineering",
      desc: "Creating responsive, accessible, and fast web UIs using React, modern JavaScript, Tailwind CSS, and Framer Motion.",
      icon: <Code2 className={isDark ? "text-cyan-400" : "text-cyan-600"} size={20} />,
      darkGradient: "bg-gradient-to-br from-cyan-500/15 via-slate-900/90 to-slate-950/90 border-cyan-500/25",
      lightGradient: "bg-gradient-to-br from-cyan-50/90 via-white to-cyan-50/30 border-cyan-200 shadow-md shadow-cyan-500/5",
    },
    {
      title: "Backend & REST APIs",
      desc: "Building secure, scalable microservices and RESTful API endpoints with Node.js, Express.js, and JWT authentication.",
      icon: <Server className={isDark ? "text-indigo-400" : "text-indigo-600"} size={20} />,
      darkGradient: "bg-gradient-to-br from-indigo-500/15 via-slate-900/90 to-slate-950/90 border-indigo-500/25",
      lightGradient: "bg-gradient-to-br from-indigo-50/90 via-white to-indigo-50/30 border-indigo-200 shadow-md shadow-indigo-500/5",
    },
    {
      title: "Database Architecture",
      desc: "Designing and managing relational and NoSQL databases with MongoDB, Mongoose ORM, MySQL, and structured schemas.",
      icon: <Database className={isDark ? "text-emerald-400" : "text-emerald-600"} size={20} />,
      darkGradient: "bg-gradient-to-br from-emerald-500/15 via-slate-900/90 to-slate-950/90 border-emerald-500/25",
      lightGradient: "bg-gradient-to-br from-emerald-50/90 via-white to-emerald-50/30 border-emerald-200 shadow-md shadow-emerald-500/5",
    },
    {
      title: "AI & Machine Learning",
      desc: "Integrating Python NLP pipelines, candidate ranking algorithms, pandas data analytics, and Streamlit prediction apps.",
      icon: <BrainCircuit className={isDark ? "text-amber-400" : "text-amber-600"} size={20} />,
      darkGradient: "bg-gradient-to-br from-amber-500/15 via-slate-900/90 to-slate-950/90 border-amber-500/25",
      lightGradient: "bg-gradient-to-br from-amber-50/90 via-white to-amber-50/30 border-amber-200 shadow-md shadow-amber-500/5",
    },
  ];

  return (
    <section
      id="about"
      className={clsx('relative', 'py-24', 'sm:py-32', 'px-4', 'sm:px-6', 'md:px-10', 'lg:px-16', 'overflow-hidden')}
    >
      {/* Ambient background glow */}
      <div className={clsx('absolute', 'top-1/3', 'left-0', 'w-96', 'h-96', 'bg-cyan-500/10', 'rounded-full', 'blur-[160px]', 'pointer-events-none')} />
      <div className={clsx('absolute', 'bottom-0', 'right-0', 'w-[500px]', 'h-[500px]', 'bg-indigo-600/10', 'rounded-full', 'blur-[170px]', 'pointer-events-none')} />

      <div className={clsx('max-w-7xl', 'mx-auto', 'w-full', 'relative', 'z-10')}>
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className={clsx('text-center', 'mb-16', 'sm:mb-20')}
        >
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-mono mb-3 ${
            isDark
              ? "bg-cyan-950/60 border-cyan-500/30 text-cyan-300"
              : "bg-cyan-50 border-cyan-200 text-cyan-700 font-semibold"
          }`}>
            <Sparkles size={12} />
            <span>ABOUT MY BACKGROUND</span>
          </div>
          <h2 className={`text-3xl sm:text-5xl font-extrabold tracking-tight ${
            isDark ? "text-white" : "text-slate-900"
          }`}>
            Development <span className={clsx('bg-gradient-to-r', 'from-cyan-400', 'to-indigo-500', 'bg-clip-text', 'text-transparent')}>With Passion</span>
          </h2>
          <div className={clsx('w-20', 'h-1', 'bg-gradient-to-r', 'from-cyan-400', 'to-indigo-500', 'mx-auto', 'mt-4', 'rounded-full')} />
        </motion.div>

        {/* Main Grid: Left Profile Card + Right Bio & Domains */}
        <div className={clsx('grid', 'grid-cols-1', 'lg:grid-cols-12', 'gap-8', 'lg:gap-10', 'items-start')}>
          
          {/* ========================================= */}
          {/* LEFT: DEDICATED PROFILE IMAGE CARD (5 cols) */}
          {/* ========================================= */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className={clsx('lg:col-span-5', 'flex', 'flex-col', 'gap-6')}
          >
            <motion.div
              whileHover={{ y: -8 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className={`relative group border rounded-3xl p-5 sm:p-6 backdrop-blur-2xl shadow-2xl transition-all duration-300 ${
                isDark
                  ? "bg-gradient-to-b from-[#0e1628]/90 via-slate-900/80 to-[#070b14]/90 border-cyan-500/20 shadow-cyan-950/30 hover:border-cyan-500/40"
                  : "bg-white border-slate-200 shadow-[0_20px_50px_rgba(0,0,0,0.08)] hover:border-cyan-400/60 hover:shadow-[0_25px_60px_rgba(6,182,212,0.12)]"
              }`}
            >
              
              {/* Backlight Ambient Glow */}
              <div className={clsx('absolute', '-inset-0.5', 'bg-gradient-to-r', 'from-cyan-500/20', 'to-indigo-500/20', 'rounded-3xl', 'blur-xl', 'opacity-50', 'group-hover:opacity-100', 'transition', 'duration-500', 'pointer-events-none')} />

              <div className={clsx('relative', 'z-10')}>
                {/* Image Container with Framing and Floating Badges */}
                <div className={`relative rounded-2xl overflow-hidden border shadow-inner group/img ${
                  isDark ? "border-slate-700/80 bg-slate-950/80" : "border-slate-200 bg-slate-50"
                }`}>
                  <div className="relative w-full flex items-center justify-center p-2">
                    <img
                      src={ProfileImg}
                      alt="Karthik P - Full Stack Developer"
                      className="w-full h-auto max-h-[480px] object-contain rounded-xl transition-transform duration-500 ease-out group-hover/img:scale-[1.02]"
                    />
                  </div>

                  {/* Top-Right Floating Status Badge */}
                  <div className={`absolute top-3.5 right-3.5 flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium backdrop-blur-md shadow-lg border ${
                    isDark
                      ? "bg-slate-950/85 border-emerald-500/40 text-emerald-400"
                      : "bg-white/95 border-emerald-300 text-emerald-700 font-semibold"
                  }`}>
                    <span className={clsx('w-2', 'h-2', 'rounded-full', 'bg-emerald-500', 'animate-pulse')} />
                    <span>Open to Roles</span>
                  </div>
                </div>

                {/* Profile Card Header Info directly below photo */}
                <div className="mt-4 flex items-center justify-between gap-2">
                  <div>
                    <h3 className={`font-bold text-lg sm:text-xl ${isDark ? "text-white" : "text-slate-900"}`}>
                      Karthik P
                    </h3>
                    <p className="text-xs text-cyan-500 font-mono font-medium">
                      Software Dev @ NavaNala Tech
                    </p>
                  </div>
                  <span className={`text-[11px] font-mono px-2.5 py-1 rounded-lg border ${
                    isDark ? "bg-slate-900/90 border-slate-700 text-slate-400" : "bg-slate-100 border-slate-200 text-slate-600"
                  }`}>
                    B.Sc CS
                  </span>
                </div>

                {/* Profile Card Bottom Info */}
                <div className={`mt-5 pt-4 border-t flex flex-col gap-3.5 ${
                  isDark ? "border-slate-800/80" : "border-slate-100"
                }`}>
                  <div className={clsx('flex', 'items-center', 'justify-between', 'text-xs')}>
                    <span className={`font-mono ${isDark ? "text-slate-400" : "text-slate-500"}`}>Specialization:</span>
                    <span className={clsx('text-cyan-500', 'font-semibold')}>C#, .NET & MERN Stack</span>
                  </div>
                  
                  <div className={clsx('flex', 'items-center', 'justify-between', 'text-xs')}>
                    <span className={`font-mono ${isDark ? "text-slate-400" : "text-slate-500"}`}>Education:</span>
                    <span className={`font-medium ${isDark ? "text-white" : "text-slate-800"}`}>B.Sc Computer Science</span>
                  </div>

                  {/* Social Buttons */}
                  <div className={clsx('flex', 'items-center', 'gap-2.5', 'pt-2')}>
                    <motion.a
                      href="https://github.com/pandikarthi567-commits"
                      target="_blank"
                      rel="noreferrer"
                      whileHover={{ scale: 1.06, y: -2 }}
                      whileTap={{ scale: 0.94 }}
                      transition={{ type: "spring", stiffness: 400, damping: 15 }}
                      className={`flex-1 py-2 rounded-xl border flex items-center justify-center gap-2 text-xs font-medium transition-all group ${
                        isDark
                          ? "bg-slate-950/80 hover:bg-slate-800 border-slate-800 text-slate-300 hover:text-cyan-300 hover:border-cyan-500/40"
                          : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700 hover:text-cyan-600 shadow-sm"
                      }`}
                    >
                      <FaGithub size={15} className={clsx('group-hover:rotate-12', 'transition-transform', 'duration-300')} />
                      <span>GitHub</span>
                    </motion.a>
                    <motion.a
                      href="https://www.linkedin.com/in/karthik-p-55986a385/"
                      target="_blank"
                      rel="noreferrer"
                      whileHover={{ scale: 1.06, y: -2 }}
                      whileTap={{ scale: 0.94 }}
                      transition={{ type: "spring", stiffness: 400, damping: 15 }}
                      className={`flex-1 py-2 rounded-xl border flex items-center justify-center gap-2 text-xs font-medium transition-all group ${
                        isDark
                          ? "bg-slate-950/80 hover:bg-slate-800 border-slate-800 text-slate-300 hover:text-indigo-300 hover:border-indigo-500/40"
                          : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700 hover:text-indigo-600 shadow-sm"
                      }`}
                    >
                      <FaLinkedin size={15} className={clsx('group-hover:scale-110', 'transition-transform', 'duration-300')} />
                      <span>LinkedIn</span>
                    </motion.a>
                  </div>
                </div>
              </div>

            </motion.div>
          </motion.div>

          {/* ========================================= */}
          {/* RIGHT: BIO STORY & DOMAIN CARDS (7 cols) */}
          {/* ========================================= */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className={clsx('lg:col-span-7', 'flex', 'flex-col', 'gap-6')}
          >
            {/* Bio Card */}
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ duration: 0.35 }}
              className={`border rounded-3xl p-6 sm:p-8 backdrop-blur-xl shadow-xl group ${
                isDark
                  ? "bg-slate-900/60 border-slate-800/90 hover:border-cyan-500/30"
                  : "bg-white border-slate-200 shadow-[0_15px_40px_rgba(0,0,0,0.06)] hover:border-cyan-400/50"
              }`}
            >
              <h3 className={`text-xl sm:text-2xl font-bold mb-4 ${
                isDark ? "text-white" : "text-slate-900"
              }`}>
                Passionate Software & Full Stack Developer
              </h3>
              
              <p className={`leading-relaxed text-sm sm:text-base mb-4 ${
                isDark ? "text-slate-300" : "text-slate-600"
              }`}>
                I am a dedicated Computer Science graduate (<strong className={isDark ? "text-white" : "text-slate-900"}>B.Sc Computer Science</strong>) with hands-on expertise building scalable Windows desktop applications and dynamic full-stack web platforms.
              </p>

              <p className={`leading-relaxed text-sm sm:text-base mb-6 ${
                isDark ? "text-slate-300" : "text-slate-600"
              }`}>
                Currently, I am working full-time at <span className={clsx('text-cyan-500', 'font-semibold')}>NavaNala Technologies Private Limited</span> developing Windows applications using <strong className={isDark ? "text-white" : "text-slate-900"}>C#, .NET, and SQL databases</strong>. Previously, as a <span className={clsx('text-indigo-400', 'font-semibold')}>Full Stack Developer Intern at DCE Technology</span>, I engineered intelligent MERN stack web applications and integrated Python NLP/ML models for recruitment automation.
              </p>

              {/* Quick Info Grid */}
              <div className={`grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-4 border-t ${
                isDark ? "border-slate-800/80" : "border-slate-100"
              }`}>
                <motion.div
                  whileHover={{ scale: 1.02, x: 2 }}
                  className={clsx('flex', 'items-center', 'gap-3', 'text-xs', 'sm:text-sm', 'p-1.5', 'rounded-xl', 'transition-all')}
                >
                  <div className={clsx('w-8', 'h-8', 'rounded-lg', 'bg-cyan-500/10', 'flex', 'items-center', 'justify-center', 'text-cyan-500', 'flex-shrink-0')}>
                    <GraduationCap size={16} />
                  </div>
                  <div>
                    <p className={`text-[11px] ${isDark ? "text-slate-400" : "text-slate-500"}`}>Degree</p>
                    <p className={`font-semibold ${isDark ? "text-white" : "text-slate-900"}`}>B.Sc Computer Science</p>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.02, x: 2 }}
                  className={clsx('flex', 'items-center', 'gap-3', 'text-xs', 'sm:text-sm', 'p-1.5', 'rounded-xl', 'transition-all')}
                >
                  <div className={clsx('w-8', 'h-8', 'rounded-lg', 'bg-indigo-500/10', 'flex', 'items-center', 'justify-center', 'text-indigo-500', 'flex-shrink-0')}>
                    <Briefcase size={16} />
                  </div>
                  <div>
                    <p className={`text-[11px] ${isDark ? "text-slate-400" : "text-slate-500"}`}>Experience</p>
                    <p className={`font-semibold ${isDark ? "text-white" : "text-slate-900"}`}>Software Dev @ NavaNala</p>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.02, x: 2 }}
                  className={clsx('flex', 'items-center', 'gap-3', 'text-xs', 'sm:text-sm', 'p-1.5', 'rounded-xl', 'transition-all')}
                >
                  <div className={clsx('w-8', 'h-8', 'rounded-lg', 'bg-emerald-500/10', 'flex', 'items-center', 'justify-center', 'text-emerald-500', 'flex-shrink-0')}>
                    <MapPin size={16} />
                  </div>
                  <div>
                    <p className={`text-[11px] ${isDark ? "text-slate-400" : "text-slate-500"}`}>Location</p>
                    <p className={`font-semibold ${isDark ? "text-white" : "text-slate-900"}`}>Erode, Tamil Nadu</p>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.02, x: 2 }}
                  className={clsx('flex', 'items-center', 'gap-3', 'text-xs', 'sm:text-sm', 'p-1.5', 'rounded-xl', 'transition-all')}
                >
                  <div className={clsx('w-8', 'h-8', 'rounded-lg', 'bg-purple-500/10', 'flex', 'items-center', 'justify-center', 'text-purple-500', 'flex-shrink-0')}>
                    <Mail size={16} />
                  </div>
                  <div>
                    <p className={`text-[11px] ${isDark ? "text-slate-400" : "text-slate-500"}`}>Email</p>
                    <p className={`font-semibold truncate ${isDark ? "text-white" : "text-slate-900"}`}>pandikarthi567@gmail.com</p>
                  </div>
                </motion.div>
              </div>

              {/* Download CV CTA */}
              <div className="mt-8">
                <motion.a
                  href={ResumePDF}
                  download="Karthik_P_Resume.pdf"
                  whileHover={{ scale: 1.06, y: -3 }}
                  whileTap={{ scale: 0.94 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  className={`group relative inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-bold text-sm transition-all duration-300 cursor-pointer backdrop-blur-md overflow-hidden ${
                    isDark
                      ? "text-white bg-slate-950/40 border border-cyan-400/50 hover:border-transparent hover:bg-gradient-to-r hover:from-cyan-500 hover:to-indigo-600 hover:shadow-[0_0_30px_rgba(6,182,212,0.75)]"
                      : "text-slate-900 bg-white border border-slate-300 shadow-md hover:bg-gradient-to-r hover:from-cyan-500 hover:to-indigo-600 hover:text-white hover:border-transparent hover:shadow-lg"
                  }`}
                >
                  <Download size={16} className={clsx('transition-transform', 'duration-300', 'group-hover:-translate-y-0.5')} />
                  <span>Download Curriculum Vitae (PDF)</span>
                </motion.a>
              </div>
            </motion.div>

            {/* Specialization / Domain Cards (2x2 Grid) */}
            <div className={clsx('grid', 'grid-cols-1', 'sm:grid-cols-2', 'gap-4')}>
              {domains.map((domain) => (
                <motion.div
                  key={domain.title}
                  whileHover={{ y: -6, scale: 1.03 }}
                  transition={{ duration: 0.25 }}
                  className={`p-4 sm:p-5 rounded-2xl border backdrop-blur-xl transition-all duration-300 shadow-md flex flex-col justify-between cursor-default group ${
                    isDark ? domain.darkGradient : domain.lightGradient
                  }`}
                >
                  <div className={clsx('flex', 'items-start', 'gap-3.5', 'mb-2')}>
                    <div className={`p-2.5 rounded-xl border shadow-sm flex-shrink-0 group-hover:scale-110 transition-transform ${
                      isDark ? "bg-slate-950/80 border-slate-800" : "bg-white border-slate-200"
                    }`}>
                      {domain.icon}
                    </div>
                    <div>
                      <h4 className={`text-sm sm:text-base font-bold mb-1 ${
                        isDark ? "text-white" : "text-slate-900"
                      }`}>
                        {domain.title}
                      </h4>
                    </div>
                  </div>
                  <p className={`text-xs leading-relaxed ${
                    isDark ? "text-slate-300" : "text-slate-600"
                  }`}>
                    {domain.desc}
                  </p>
                </motion.div>
              ))}
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default About;
