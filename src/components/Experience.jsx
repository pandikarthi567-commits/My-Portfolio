import React from "react";
import { motion } from "framer-motion";
<<<<<<< HEAD

const experiences = [
  {
    period: "December 2025 - Present",
    role: "Full Stack Development Intern(MERN Stack)",
    company: "DCE Technology",
    points: [
      "Developed dynamic and scalable web applications using the MERN Stack (MongoDB, Express.js, React.js, Node.js)",
      "Created reusable React components and responsive user interfaces with modern UI/UX principles",
      "Built secure REST APIs and integrated frontend applications with backend services",
      "Managed MongoDB collections, schemas, and database operations using Mongoose",
      "Implemented authentication and authorization using JWT and protected routes",
      "Worked with Git and GitHub for version control and team collaboration",
      "Optimized application performance and improved user experience across devices",
      "Participated in end-to-end project development, testing, deployment, and maintenance",
    ],
=======
import {
  Briefcase,
  Calendar,
  Building2,
  CheckCircle2,
  Sparkles,
  MapPin,
  BadgeCheck,
} from "lucide-react";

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
>>>>>>> a0deadb (feat: initialize project structure with core components, theme context, and asset files)
  },
];

function Experience() {
  return (
    <section
      id="experience"
<<<<<<< HEAD
      className="min-h-screen py-24 px-6 md:px-12 bg-[#07071d]"
    >
      <div className="max-w-3xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl font-bold text-white">Experience</h2>

          <div className="w-20 h-1 bg-cyan-400 mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-4 top-0 h-full w-1 bg-cyan-500/40" />

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="relative flex items-start mb-16"
            >
              {/* Timeline Dot */}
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

              {/* Content */}
              <div className="ml-12 w-full relative group">
                {/* Date Badge */}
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
                  {exp.period}
                </span>

                {/* Glow Effect */}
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
                  {/* Role */}
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {exp.role}
                  </h3>

                  {/* Company */}
                  <h4 className="text-lg text-slate-300 mb-5">
                    {exp.company}
                  </h4>

                  {/* Points */}
                  <ul className="space-y-3">
                    {exp.points.map((point, i) => (
                      <li
                        key={i}
                        className="text-slate-300 flex items-start leading-relaxed"
                      >
                        <span className="text-cyan-400 mr-3 mt-1">•</span>
=======
      className="relative py-24 sm:py-32 px-4 sm:px-6 md:px-10 lg:px-16 overflow-hidden bg-[#050816]/70"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-indigo-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto w-full relative z-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950/60 border border-indigo-500/30 text-indigo-300 text-xs font-mono mb-3">
            <Briefcase size={12} />
            <span>CAREER PATHWAY</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Work <span className="bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-indigo-500 mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* Experience Timeline Cards */}
        <div className="relative flex flex-col gap-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="relative p-6 sm:p-8 rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 backdrop-blur-xl transition-all duration-300 shadow-xl group"
            >
              {/* Backlight glow */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500/20 to-cyan-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="relative z-10">
                {/* Header Info */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
                  <div>
                    <div className="flex items-center gap-2.5 mb-1.5 flex-wrap">
                      <h3 className="text-xl sm:text-2xl font-bold text-white">
                        {exp.role}
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-cyan-500/10 border border-cyan-400/30 text-cyan-300">
                        {exp.badge}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 text-xs sm:text-sm text-slate-400 flex-wrap">
                      <span className="flex items-center gap-1 text-slate-200 font-medium">
                        <Building2 size={15} className="text-cyan-400" />
                        {exp.company}
                      </span>
                      <span className="flex items-center gap-1 text-slate-400">
                        <MapPin size={14} />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-300 self-start md:self-auto shadow-inner">
                    <Calendar size={13} className="text-cyan-400" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                {/* Responsibilities */}
                <div className="mt-6">
                  <h4 className="text-xs uppercase tracking-widest text-slate-400 font-mono mb-4 flex items-center gap-2">
                    <Sparkles size={13} className="text-cyan-400" />
                    Key Responsibilities & Highlights
                  </h4>

                  <ul className="space-y-3">
                    {exp.points.map((point, i) => (
                      <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                        <CheckCircle2 size={16} className="text-cyan-400 flex-shrink-0 mt-0.5" />
>>>>>>> a0deadb (feat: initialize project structure with core components, theme context, and asset files)
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
<<<<<<< HEAD
=======

                {/* Technologies Applied */}
                <div className="mt-6 pt-5 border-t border-slate-800/80 flex flex-wrap items-center gap-2">
                  <span className="text-xs text-slate-400 mr-2 font-mono">Tech Stack:</span>
                  {exp.tech.map((t) => (
                    <motion.span
                      key={t}
                      whileHover={{ scale: 1.1, y: -2 }}
                      className="px-3 py-1 rounded-xl text-xs font-mono bg-slate-950 border border-slate-800 hover:border-cyan-400/40 text-slate-300 hover:text-cyan-300 transition-colors cursor-default"
                    >
                      {t}
                    </motion.span>
                  ))}
                </div>
>>>>>>> a0deadb (feat: initialize project structure with core components, theme context, and asset files)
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

export default Experience;