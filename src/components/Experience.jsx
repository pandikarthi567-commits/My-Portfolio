import React from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  Calendar,
  Building2,
  CheckCircle2,
  Sparkles,
  MapPin,
  BadgeCheck,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";

// Safe clsx helper to prevent any runtime ReferenceError
const clsx = (...classes) => classes.flat().filter(Boolean).join(" ");

const experiences = [
  {
    role: "Software Developer",
    company: "NavaNala Technologies Private Limited",
    location: "Erode, Tamil Nadu | On-site",
    period: "Jul 2026 – Present",
    type: "Full-time",
    badge: "Present Role",
    points: [
      "Developing Windows applications using C# and .NET.",
      "Working with Oracle databases(SQL Database), queries, joins, and stored procedures.",
      "Implementing CRUD operations and database integration.",
      "Applying OOP, exception handling, asynchronous programming, and debugging.",
      "Using Visual Studio and Git for application development.",
    ],
    tech: ["C#", ".NET", "Oracle and SQL", "Stored Procedures", "OOP", "Visual Studio", "Git"],
  },
  {
    role: "Full Stack Developer Intern — MERN Stack",
    company: "DCE Technology",
    location: "Virudhunagar, Tamil Nadu | On-site",
    period: "Dec 2025 – Apr 2026",
    type: "Internship",
    badge: "Completed",
    points: [
      "Developed an intelligent job recruitment portal using MERN stack.",
      "Built frontend interfaces using React.js, Tailwind CSS, and Vite.",
      "Developed REST APIs using Node.js and Express.js.",
      "Worked with MongoDB and Mongoose for database operations.",
      "Implemented JWT authentication and role-based authorization.",
      "Integrated Python NLP/ML for resume screening and candidate matching.",
      "Implemented job search, filtering, notifications, and interview scheduling.",
      "Deployed applications using Vercel, Render, and MongoDB Atlas.",
    ],
    tech: ["React.js", "Tailwind CSS", "Vite", "Node.js", "Express.js", "MongoDB", "Mongoose", "JWT", "Python ML", "Vercel"],
  },
];

function Experience() {
  const { isDark } = useTheme();

  return (
    <section
      id="experience"
      className={clsx('relative', 'py-24', 'sm:py-32', 'px-4', 'sm:px-6', 'md:px-10', 'lg:px-16', 'overflow-hidden')}
    >
      {/* Background ambient lighting */}
      <div className={clsx('absolute', 'top-1/4', 'right-0', 'w-96', 'h-96', 'bg-cyan-500/10', 'rounded-full', 'blur-[140px]', 'pointer-events-none')} />
      <div className={clsx('absolute', 'bottom-10', 'left-10', 'w-96', 'h-96', 'bg-indigo-600/10', 'rounded-full', 'blur-[140px]', 'pointer-events-none')} />

      <div className={clsx('max-w-4xl', 'mx-auto', 'w-full', 'relative', 'z-10')}>
        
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
            <Briefcase size={12} />
            <span>CAREER MILESTONES</span>
          </div>
          <h2 className={`text-3xl sm:text-5xl font-extrabold tracking-tight ${
            isDark ? "text-white" : "text-slate-900"
          }`}>
            Work <span className={clsx('bg-gradient-to-r', 'from-cyan-400', 'to-indigo-500', 'bg-clip-text', 'text-transparent')}>Experience</span>
          </h2>
          <div className={clsx('w-20', 'h-1', 'bg-gradient-to-r', 'from-cyan-400', 'to-indigo-500', 'mx-auto', 'mt-4', 'rounded-full')} />
        </motion.div>

        {/* Experience Timeline Cards */}
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.role}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -6, scale: 1.01 }}
              className={`relative rounded-3xl p-6 sm:p-8 md:p-10 border backdrop-blur-xl transition-all duration-300 shadow-xl group ${
                isDark
                  ? "bg-gradient-to-b from-[#0e1628]/90 via-slate-900/80 to-[#070b14]/90 border-cyan-500/25 shadow-cyan-950/30 hover:border-cyan-500/40"
                  : "bg-white border-slate-200 shadow-[0_20px_50px_rgba(0,0,0,0.06)] hover:border-cyan-400/60 hover:shadow-[0_25px_60px_rgba(6,182,212,0.12)]"
              }`}
            >
              {/* Glow Accent */}
              <div className={clsx('absolute', '-inset-0.5', 'bg-gradient-to-r', 'from-cyan-500/20', 'to-indigo-500/20', 'rounded-3xl', 'blur-xl', 'opacity-0', 'group-hover:opacity-100', 'transition-opacity', 'duration-500', 'pointer-events-none')} />

              <div className={clsx('relative', 'z-10')}>
                
                {/* Card Top Row */}
                <div className={clsx('flex', 'flex-col', 'sm:flex-row', 'sm:items-center', 'justify-between', 'gap-4', 'pb-6', 'border-b', 'border-slate-800/80')}>
                  <div className={clsx('flex', 'items-start', 'gap-4')}>
                    <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform ${
                      isDark
                        ? "bg-slate-950 border-slate-800 text-cyan-400"
                        : "bg-slate-50 border-slate-200 text-cyan-600"
                    }`}>
                      <Building2 size={28} />
                    </div>
                    <div>
                      <div className={clsx('flex', 'items-center', 'gap-2', 'mb-1')}>
                        <span className={`px-2.5 py-0.5 rounded-full border text-[11px] font-mono font-medium ${
                          isDark
                            ? "bg-cyan-950/60 border-cyan-500/30 text-cyan-300"
                            : "bg-cyan-50 border-cyan-200 text-cyan-700 font-semibold"
                        }`}>
                          {exp.type}
                        </span>
                        <span className={`flex items-center gap-1 text-[11px] font-medium ${
                          isDark ? "text-emerald-400" : "text-emerald-600 font-semibold"
                        }`}>
                          <BadgeCheck size={13} />
                          {exp.badge}
                        </span>
                      </div>
                      <h3 className={`text-xl sm:text-2xl font-bold tracking-tight ${
                        isDark ? "text-white" : "text-slate-900"
                      }`}>
                        {exp.role}
                      </h3>
                      <p className={clsx('text-cyan-500', 'font-semibold', 'text-sm')}>
                        {exp.company}
                      </p>
                    </div>
                  </div>

                  <div className={clsx('flex', 'flex-col', 'sm:items-end', 'gap-1', 'text-xs')}>
                    <div className={`flex items-center gap-1.5 font-mono ${
                      isDark ? "text-slate-300" : "text-slate-600"
                    }`}>
                      <Calendar size={14} className="text-cyan-500" />
                      <span>{exp.period}</span>
                    </div>
                    <div className={`flex items-center gap-1.5 ${
                      isDark ? "text-slate-400" : "text-slate-500"
                    }`}>
                      <MapPin size={13} />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                {/* Highlights List */}
                <div className="mt-6">
                  <h4 className={`text-xs uppercase tracking-widest font-mono mb-4 flex items-center gap-2 ${
                    isDark ? "text-slate-400" : "text-slate-500 font-semibold"
                  }`}>
                    <Sparkles size={13} className="text-cyan-500" />
                    Key Responsibilities & Highlights
                  </h4>

                  <ul className="space-y-3">
                    {exp.points.map((point, i) => (
                      <li key={i} className={`flex items-start gap-3 text-xs sm:text-sm leading-relaxed ${
                        isDark ? "text-slate-300" : "text-slate-600"
                      }`}>
                        <CheckCircle2 size={16} className={clsx('text-cyan-500', 'flex-shrink-0', 'mt-0.5')} />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies Applied */}
                <div className={`mt-6 pt-5 border-t flex flex-wrap items-center gap-2 ${
                  isDark ? "border-slate-800/80" : "border-slate-100"
                }`}>
                  <span className={`text-xs mr-2 font-mono ${
                    isDark ? "text-slate-400" : "text-slate-500"
                  }`}>Tech Stack:</span>
                  {exp.tech.map((t) => (
                    <motion.span
                      key={t}
                      whileHover={{ scale: 1.1, y: -2 }}
                      className={`px-3 py-1 rounded-xl text-xs font-mono border transition-colors cursor-default ${
                        isDark
                          ? "bg-slate-950 border-slate-800 hover:border-cyan-400/40 text-slate-300 hover:text-cyan-300"
                          : "bg-slate-50 border-slate-200 hover:border-cyan-400 text-slate-700 hover:text-cyan-700 shadow-sm"
                      }`}
                    >
                      {t}
                    </motion.span>
                  ))}
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Experience;
