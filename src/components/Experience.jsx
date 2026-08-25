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

const experiences = [
  {
    role: "Full Stack Development Intern (MERN Stack)",
    company: "DCE Technology",
    location: "Virudhunagar / Remote",
    period: "December 2025 - Present",
    type: "Internship",
    badge: "Current Role",
    points: [
      "Architected and deployed dynamic, responsive web applications utilizing the MERN stack (MongoDB, Express.js, React.js, Node.js).",
      "Engineered robust RESTful APIs with secure token-based authentication (JWT), role-based access control, and request validation.",
      "Designed normalized MongoDB schemas and optimized complex data queries using Mongoose ORM.",
      "Crafted modular, reusable React UI components with Tailwind CSS for seamless cross-platform responsive performance.",
      "Leveraged Git and GitHub workflows for agile team collaboration, code reviews, and continuous version control.",
      "Participated across the full software development lifecycle (SDLC) from design and implementation to testing and maintenance.",
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "JWT", "Git"],
  },
];

function Experience() {
  const { isDark } = useTheme();

  return (
    <section
      id="experience"
      className="relative py-24 sm:py-32 px-4 sm:px-6 md:px-10 lg:px-16 overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto w-full relative z-10">
        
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
            <Briefcase size={12} />
            <span>CAREER MILESTONES</span>
          </div>
          <h2 className={`text-3xl sm:text-5xl font-extrabold tracking-tight ${
            isDark ? "text-white" : "text-slate-900"
          }`}>
            Work <span className="bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-indigo-500 mx-auto mt-4 rounded-full" />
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
              <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="relative z-10">
                
                {/* Card Top Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800/80">
                  <div className="flex items-start gap-4">
                    <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform ${
                      isDark
                        ? "bg-slate-950 border-slate-800 text-cyan-400"
                        : "bg-slate-50 border-slate-200 text-cyan-600"
                    }`}>
                      <Building2 size={28} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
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
                      <p className="text-cyan-500 font-semibold text-sm">
                        {exp.company}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:items-end gap-1 text-xs">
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
                        <CheckCircle2 size={16} className="text-cyan-500 flex-shrink-0 mt-0.5" />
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