import React from "react";
import { motion } from "framer-motion";
<<<<<<< HEAD
=======
import {
  GraduationCap,
  Calendar,
  Building2,
  Award,
  BookOpen,
  CheckCircle2,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";
>>>>>>> a0deadb (feat: initialize project structure with core components, theme context, and asset files)

const educationData = [
  {
    period: "2023 - 2026",
<<<<<<< HEAD
    degree: "Bachelor of Science in Computer Science (B.Sc Computer science)",
    institution: "V.H.N.S.N College, Virudhunagar",
    score: "76.77%",
    points: [
      "Studied Programming, Database Management Systems, Data Structures, and Software Engineering",
      "Developed academic projects using Java, Python, PHP, MySQL, and Web Technologies",
      "Participated in technical competitions and inter-college events",
      "Built a strong foundation in computer science and software development",
    ],
  },

  {
    period: "2022 - 2023",
    degree: "Higher Secondary Certificate (HSC)",
    institution: "KVS Higher Secondary School, Virudhunagar",
    score: "76.66%",
    points: [
      "Completed Higher Secondary Education under State Board",
      "Focused on Mathematics and Computer Science subjects",
      "Developed analytical and problem-solving skills",
    ],
  },

  {
    period: "2020 - 2021",
    degree: "Secondary School Leaving Certificate (SSLC)",
    institution: "KVS Higher Secondary School, Virudhunagar",
    score: "Pass",
    points: [
      "Completed Secondary Education under State Board",
      "Built a strong academic foundation in science and mathematics",
=======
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
      "Major focus on Mathematics, Computer Science, and Physics.",
      "Strengthened mathematical logic, programming fundamentals, and algorithmic reasoning.",
    ],
  },
  {
    period: "2020 - 2021",
    degree: "Secondary School Leaving Certificate (SSLC - 10th)",
    institution: "KVS Higher Secondary School",
    location: "Virudhunagar, Tamil Nadu",
    score: "First Class",
    status: "Completed",
    points: [
      "Completed standard secondary education under State Board with distinction.",
      "Built a solid foundation in sciences, mathematics, and analytical thinking.",
>>>>>>> a0deadb (feat: initialize project structure with core components, theme context, and asset files)
    ],
  },
];

function Education() {
<<<<<<< HEAD
  return (
    <section
      id="education"
      className="min-h-screen py-24 px-6 md:px-12 bg-[#07071d]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl font-bold text-white">
            Education
          </h2>

          <div className="w-20 h-1 bg-cyan-400 mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-4 top-0 h-full w-1 bg-cyan-500/40" />

          {educationData.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.7,
                delay: index * 0.15,
              }}
              viewport={{ once: true }}
              className="relative flex items-start mb-16"
            >
              {/* Dot */}
              <div
                className="
                  absolute
                  left-4
                  w-6
                  h-6
                  rounded-full
                  bg-cyan-400
                  border-4
                  border-[#07071d]
                  transform
                  -translate-x-1/2
                  shadow-[0_0_20px_rgba(34,211,238,0.8)]
                "
              />

              <div className="ml-12 w-full relative group">
                {/* Date */}
                <span
                  className="
                    inline-block
                    px-4
                    py-2
                    rounded-full
                    bg-cyan-500/10
                    border
                    border-cyan-400/30
                    text-cyan-400
                    text-sm
                    font-semibold
                    mb-4
                  "
                >
                  {edu.period}
                </span>

                {/* Glow */}
                <div
                  className="
                    absolute
                    inset-0
                    rounded-3xl
                    bg-linear-to-r
                    from-cyan-500
                    to-purple-500
                    blur-xl
                    opacity-0
                    group-hover:opacity-30
                    transition-all
                    duration-500
                  "
                />

                {/* Card */}
                <div
                  className="
                    relative
                    bg-[#090924]
                    border-l-4
                    border-cyan-400
                    rounded-3xl
                    p-8
                    border
                    hover:border-cyan-400/50
                    hover:shadow-[0_0_30px_rgba(34,211,238,0.2)]
                    transition-all
                    duration-500
                  "
                >
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {edu.degree}
                  </h3>

                  <h4 className="text-lg text-slate-300 mb-2">
                    {edu.institution}
                  </h4>

                  <p className="text-cyan-400 font-semibold mb-5">
                    Score: {edu.score}
                  </p>

                  <ul className="space-y-3">
                    {edu.points.map((point, i) => (
                      <li
                        key={i}
                        className="text-slate-300 flex items-start leading-relaxed"
                      >
                        <span className="text-cyan-400 mr-3 mt-1">
                          •
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
=======
  const { isDark } = useTheme();

  return (
    <section
      id="education"
      className="relative py-24 sm:py-32 px-4 sm:px-6 md:px-10 lg:px-16 overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto w-full relative z-10">
        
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
            <GraduationCap size={12} />
            <span>ACADEMIC FOUNDATION</span>
          </div>
          <h2 className={`text-3xl sm:text-5xl font-extrabold tracking-tight ${
            isDark ? "text-white" : "text-slate-900"
          }`}>
            Academic <span className="bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent">Education</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-indigo-500 mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* Timeline Layout */}
        <div className={`relative border-l-2 ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-10 ${
          isDark ? "border-slate-800" : "border-slate-200"
        }`}>
          {educationData.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              whileHover={{ y: -5, x: 4 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative group"
            >
              {/* Timeline Indicator Dot */}
              <div className={`absolute -left-[35px] sm:-left-[51px] top-1.5 w-6 h-6 rounded-full border-2 border-cyan-500 flex items-center justify-center shadow-md group-hover:scale-125 transition-transform ${
                isDark ? "bg-slate-950 shadow-[0_0_12px_rgba(34,211,238,0.5)]" : "bg-white shadow-[0_0_10px_rgba(6,182,212,0.3)]"
              }`}>
                <div className="w-2 h-2 rounded-full bg-cyan-500" />
              </div>

              {/* Education Card */}
              <div className={`p-6 sm:p-7 rounded-3xl border backdrop-blur-xl transition-all duration-300 shadow-xl relative ${
                isDark
                  ? "bg-slate-900/70 border-slate-800 group-hover:border-cyan-500/40"
                  : "bg-white border-slate-200 shadow-[0_15px_40px_rgba(0,0,0,0.06)] group-hover:border-cyan-400"
              }`}>
                <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500/10 to-indigo-500/10 rounded-3xl blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <div className="relative z-10">
                  <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b ${
                    isDark ? "border-slate-800" : "border-slate-100"
                  }`}>
                    <div>
                      <h3 className={`text-lg sm:text-xl font-bold mb-1 ${
                        isDark ? "text-white" : "text-slate-900"
                      }`}>
                        {edu.degree}
                      </h3>
                      <div className={`flex items-center gap-3 text-xs sm:text-sm ${
                        isDark ? "text-slate-300" : "text-slate-600"
                      }`}>
                        <span className="flex items-center gap-1.5 font-medium text-cyan-500">
                          <Building2 size={15} />
                          {edu.institution}
                        </span>
                        <span className={isDark ? "text-slate-500" : "text-slate-300"}>•</span>
                        <span className={isDark ? "text-slate-400" : "text-slate-500"}>{edu.location}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-start sm:self-auto flex-wrap">
                      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full border text-xs font-mono ${
                        isDark
                          ? "bg-slate-950 border-slate-800 text-cyan-300"
                          : "bg-slate-50 border-slate-200 text-cyan-700 font-semibold shadow-sm"
                      }`}>
                        <Calendar size={12} />
                        {edu.period}
                      </span>
                      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full border text-xs font-semibold ${
                        isDark
                          ? "bg-emerald-950/60 border-emerald-500/30 text-emerald-300"
                          : "bg-emerald-50 border-emerald-200 text-emerald-700 shadow-sm"
                      }`}>
                        <Award size={13} />
                        {edu.score}
                      </span>
                    </div>
                  </div>

                  <div className="mt-5">
                    <ul className="space-y-2.5">
                      {edu.points.map((point, i) => (
                        <li key={i} className={`flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed ${
                          isDark ? "text-slate-300" : "text-slate-600"
                        }`}>
                          <CheckCircle2 size={15} className="text-cyan-500 flex-shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
>>>>>>> a0deadb (feat: initialize project structure with core components, theme context, and asset files)
                </div>
              </div>
            </motion.div>
          ))}
        </div>
<<<<<<< HEAD
=======

>>>>>>> a0deadb (feat: initialize project structure with core components, theme context, and asset files)
      </div>
    </section>
  );
}

export default Education;