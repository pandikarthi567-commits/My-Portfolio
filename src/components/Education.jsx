import React from "react";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Calendar,
  Building2,
  Award,
  BookOpen,
  CheckCircle2,
  MapPin,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const educationData = [
  {
    period: "2023 - 2026",
    degree: "Bachelor of Science in Computer Science (B.Sc Computer Science)",
    institution: "V.H.N.S.N College",
    location: "Virudhunagar, Tamil Nadu",
    score: "76.77%",
    status: "Graduating 2026",
    points: [
      "Rigorous core curriculum in Data Structures, Algorithms, DBMS, OOP, and Software Engineering principles.",
      "Developed end-to-end academic applications utilizing React, Node.js, Python, PHP, and MySQL.",
      "Actively engaged in inter-college technical hackathons, symposiums, and coding competitions.",
      "Acquired strong analytical problem-solving skills and modern software engineering practices.",
    ],
  },
  {
    period: "2022 - 2023",
    degree: "Higher Secondary Certificate (HSC - 12th)",
    institution: "KVS Higher Secondary School",
    location: "Virudhunagar, Tamil Nadu",
    score: "76.66%",
    status: "Completed",
    points: [
      "Completed Higher Secondary Education under State Board with major in Computer Science and Mathematics.",
      "Developed strong foundational programming logic, computer science fundamentals, and mathematics skills.",
    ],
  },
  {
    period: "2020 - 2021",
    degree: "Secondary School Leaving Certificate (SSLC - 10th)",
    institution: "KVS Higher Secondary School",
    location: "Virudhunagar, Tamil Nadu",
    score: "Pass",
    status: "Completed",
    points: [
      "Completed Secondary Education under State Board with solid fundamentals in science, algebra, and logical analysis.",
    ],
  },
];

function Education() {
  const { isDark } = useTheme();

  return (
    <section
      id="education"
      className="relative py-24 sm:py-32 px-4 sm:px-6 md:px-10 lg:px-16 overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-indigo-600/10 rounded-full blur-[160px] pointer-events-none" />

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
            <GraduationCap size={12} />
            <span>ACADEMIC FOUNDATION</span>
          </div>
          <h2 className={`text-3xl sm:text-5xl font-extrabold tracking-tight ${
            isDark ? "text-white" : "text-slate-900"
          }`}>
            Education & <span className="bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent">Qualifications</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-indigo-500 mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* Education Timeline Cards */}
        <div className="space-y-6 sm:space-y-8">
          {educationData.map((edu, index) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -6, scale: 1.01 }}
              className={`relative rounded-3xl p-6 sm:p-8 md:p-9 border backdrop-blur-xl transition-all duration-300 shadow-xl group ${
                isDark
                  ? "bg-gradient-to-b from-[#0e1628]/90 via-slate-900/80 to-[#070b14]/90 border-slate-800 hover:border-cyan-500/40"
                  : "bg-white border-slate-200 shadow-[0_20px_50px_rgba(0,0,0,0.06)] hover:border-cyan-400/60 hover:shadow-[0_25px_60px_rgba(6,182,212,0.12)]"
              }`}
            >
              {/* Backlight Glow Accent */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="relative z-10">
                
                {/* Header Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-800/80">
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center shadow-md group-hover:scale-110 transition-transform ${
                      isDark
                        ? "bg-slate-950 border-slate-800 text-cyan-400"
                        : "bg-slate-50 border-slate-200 text-cyan-600"
                    }`}>
                      <BookOpen size={24} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`px-2.5 py-0.5 rounded-full border text-[11px] font-mono font-medium ${
                          isDark
                            ? "bg-cyan-950/60 border-cyan-500/30 text-cyan-300"
                            : "bg-cyan-50 border-cyan-200 text-cyan-700 font-semibold"
                        }`}>
                          {edu.status}
                        </span>
                        <span className={`px-2.5 py-0.5 rounded-full border text-[11px] font-mono font-medium ${
                          isDark
                            ? "bg-emerald-950/60 border-emerald-500/30 text-emerald-400"
                            : "bg-emerald-50 border-emerald-200 text-emerald-700 font-semibold"
                        }`}>
                          Score: {edu.score}
                        </span>
                      </div>
                      <h3 className={`text-lg sm:text-xl font-bold tracking-tight ${
                        isDark ? "text-white" : "text-slate-900"
                      }`}>
                        {edu.degree}
                      </h3>
                      <p className="text-cyan-500 font-semibold text-sm">
                        {edu.institution}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:items-end gap-1 text-xs">
                    <div className={`flex items-center gap-1.5 font-mono ${
                      isDark ? "text-slate-300" : "text-slate-600"
                    }`}>
                      <Calendar size={14} className="text-cyan-500" />
                      <span>{edu.period}</span>
                    </div>
                    <div className={`flex items-center gap-1.5 ${
                      isDark ? "text-slate-400" : "text-slate-500"
                    }`}>
                      <MapPin size={13} />
                      <span>{edu.location}</span>
                    </div>
                  </div>
                </div>

                {/* Bullets */}
                <div className="mt-5">
                  <ul className="space-y-2.5">
                    {edu.points.map((pt, i) => (
                      <li key={i} className={`flex items-start gap-3 text-xs sm:text-sm leading-relaxed ${
                        isDark ? "text-slate-300" : "text-slate-600"
                      }`}>
                        <CheckCircle2 size={15} className="text-cyan-500 flex-shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Education;