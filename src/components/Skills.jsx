<<<<<<< HEAD
import React from "react";
import { motion } from "framer-motion";

=======
import React, { useState } from "react";
import { motion } from "framer-motion";
>>>>>>> a0deadb (feat: initialize project structure with core components, theme context, and asset files)
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGithub,
  FaJava,
  FaPython,
  FaPhp,
} from "react-icons/fa";
<<<<<<< HEAD

=======
>>>>>>> a0deadb (feat: initialize project structure with core components, theme context, and asset files)
import {
  SiMongodb,
  SiMysql,
  SiBootstrap,
<<<<<<< HEAD
} from "react-icons/si";

=======
  SiTailwindcss,
  SiExpress,
  SiPostman,
  SiPostgresql,
  SiPandas,
} from "react-icons/si";
>>>>>>> a0deadb (feat: initialize project structure with core components, theme context, and asset files)
import {
  Database,
  Code2,
  Server,
<<<<<<< HEAD
} from "lucide-react";

const ICON_SIZE = 30;

/* ========================================= */
/* SKILL DATA */
/* ========================================= */

const skillCategories = [
  {
    title: "Programming Languages",
    skills: [
      { name: "Java", icon: <FaJava size={ICON_SIZE} /> },
      { name: "Python", icon: <FaPython size={ICON_SIZE} /> },
      { name: "C", icon: <Code2 size={ICON_SIZE} /> },
      { name: "PHP", icon: <FaPhp size={ICON_SIZE} /> },
      {
        name: ".NET (Basics)",
        icon: <Code2 size={ICON_SIZE} />,
      },
    ],
  },

  {
    title: "Web Technologies",
    skills: [
      { name: "HTML5", icon: <FaHtml5 size={ICON_SIZE} /> },
      { name: "CSS3", icon: <FaCss3Alt size={ICON_SIZE} /> },
      { name: "JavaScript", icon: <FaJs size={ICON_SIZE} /> },
      { name: "React", icon: <FaReact size={ICON_SIZE} /> },
      { name: "Node.js", icon: <FaNodeJs size={ICON_SIZE} /> },
      {
        name: "Express JS",
        icon: <Server size={ICON_SIZE} />,
      },
      {
        name: "REST APIs",
        icon: <Database size={ICON_SIZE} />,
      },
      {
        name: "Bootstrap",
        icon: <SiBootstrap size={ICON_SIZE} />,
      },
      {
        name: "Tailwind CSS",
        icon: <Code2 size={ICON_SIZE} />,
      },
    ],
  },

  {
    title: "Database",
    skills: [
      {
        name: "MySQL",
        icon: <SiMysql size={ICON_SIZE} />,
      },

      {
        name: "MongoDB",
        icon: <SiMongodb size={ICON_SIZE} />,
      },
    ],
  },

  {
    title: "Tools & Platforms",
    skills: [
      {
        name: "VS Code",
        icon: <Code2 size={ICON_SIZE} />,
      },

      {
        name: "Apache Tomcat",
        icon: <Server size={ICON_SIZE} />,
      },

      {
        name: "XAMPP",
        icon: <Server size={ICON_SIZE} />,
      },

      {
        name: "GitHub",
        icon: <FaGithub size={ICON_SIZE} />,
      },
    ],
  },

  {
    title: "Data Analytics",
    skills: [
      {
        name: "Excel",
        icon: <Database size={ICON_SIZE} />,
      },

      {
        name: "Pandas",
        icon: <FaPython size={ICON_SIZE} />,
      },
    ],
  },
];

/* ========================================= */
/* ANIMATIONS */
/* ========================================= */

const containerVariants = {
  hidden: {},

  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 25,
    scale: 0.95,
  },

  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.45,
      ease: "easeOut",
    },
  },
};

/* ========================================= */
/* COMPONENT */
/* ========================================= */

function Skills() {
  return (
    <section
      id="skills"
      className="
        relative
        overflow-hidden
        py-16
        sm:py-20
        lg:py-24
        px-4
        sm:px-6
        md:px-10

        bg-gradient-to-br
        from-[#050816]
        via-[#07071d]
        to-[#12061f]
      "
    >
      {/* ========================================= */}
      {/* BACKGROUND GLOW */}
      {/* ========================================= */}

      <div
        className="
          absolute
          top-0
          left-0
          w-[300px]
          h-[300px]
          bg-cyan-500/10
          rounded-full
          blur-[120px]
        "
      />

      <div
        className="
          absolute
          bottom-0
          right-0
          w-[350px]
          h-[350px]
          bg-purple-500/10
          rounded-full
          blur-[120px]
        "
      />

      {/* ========================================= */}
      {/* MAIN CONTAINER */}
      {/* ========================================= */}

      <div
        className="
          relative
          z-10
          max-w-7xl
          mx-auto
        "
      >
        {/* ========================================= */}
        {/* SECTION HEADER */}
        {/* ========================================= */}

        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.7,
          }}
          viewport={{ once: true }}
          className="
            text-center
            mb-14
            sm:mb-16
          "
        >
          <h2
            className="
              text-4xl
              sm:text-5xl
              md:text-6xl
              font-black
              text-white
              tracking-wide
            "
          >
            Skills
          </h2>

          <div
            className="
              w-24
              h-1
              bg-gradient-to-r
              from-cyan-400
              to-purple-500
              mx-auto
              mt-5
              rounded-full
            "
          />

          <p
            className="
              text-gray-400
              text-sm
              sm:text-base
              mt-6
              max-w-2xl
              mx-auto
              leading-7
            "
          >
            Technologies, programming languages,
            frameworks, and tools that I use for
            modern full stack web development and
            software engineering.
          </p>
        </motion.div>

        {/* ========================================= */}
        {/* SKILL CATEGORIES */}
        {/* ========================================= */}

        <div className="space-y-12">
          {skillCategories.map(
            (category, categoryIndex) => (
              <motion.div
                key={category.title}
                initial={{
                  opacity: 0,
                  y: 30,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.5,
                  delay: categoryIndex * 0.08,
                }}
                viewport={{ once: true }}
              >
                {/* CATEGORY TITLE */}

                <div
                  className="
                    flex
                    items-center
                    gap-3
                    mb-6
                  "
                >
                  <div
                    className="
                      w-1.5
                      h-8
                      rounded-full
                      bg-gradient-to-b
                      from-cyan-400
                      to-purple-500
                    "
                  />

                  <h3
                    className="
                      text-xl
                      sm:text-2xl
                      md:text-3xl
                      font-bold
                      text-white
                    "
                  >
                    {category.title}
                  </h3>
                </div>

                {/* SKILL GRID */}

                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="
                    grid
                    grid-cols-2
                    sm:grid-cols-2
                    md:grid-cols-3
                    lg:grid-cols-4
                    xl:grid-cols-5
                    gap-4
                    sm:gap-5
                  "
                >
                  {category.skills.map((skill) => (
                    <motion.div
                      key={skill.name}
                      variants={cardVariants}
                      whileHover={{
                        y: -6,
                        scale: 1.03,
                      }}
                      whileTap={{
                        scale: 0.98,
                      }}
                      className="
                        relative
                        group
                      "
                    >
                      {/* Glow Effect */}

                      <div
                        className="
                          absolute
                          inset-0
                          rounded-2xl
                          bg-gradient-to-r
                          from-cyan-500
                          via-blue-500
                          to-purple-500
                          opacity-0
                          blur-xl
                          group-hover:opacity-20
                          transition-all
                          duration-500
                        "
                      />

                      {/* Card */}

                      <div
                        className="
                          relative
                          h-[130px]
                          sm:h-[145px]

                          rounded-2xl
                          border
                          border-cyan-400/10

                          bg-[#090924]/80
                          backdrop-blur-xl

                          flex
                          flex-col
                          items-center
                          justify-center

                          gap-3
                          px-3

                          transition-all
                          duration-300

                          hover:border-cyan-400/40
                          hover:shadow-[0_0_30px_rgba(34,211,238,0.18)]
                        "
                      >
                        {/* Icon */}

                        <div
                          className="
                            text-cyan-400
                            transition-all
                            duration-300

                            group-hover:text-white
                            group-hover:scale-110
                          "
                        >
                          {skill.icon}
                        </div>

                        {/* Skill Name */}

                        <h4
                          className="
                            text-white
                            text-center
                            text-xs
                            sm:text-sm
                            font-semibold
                            leading-tight
                          "
                        >
                          {skill.name}
                        </h4>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            )
          )}
        </div>
=======
  Layers,
  Sparkles,
  Terminal,
  Cpu,
  CheckCircle2,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";

// Safe clsx helper to prevent any runtime ReferenceError
const clsx = (...classes) => classes.flat().filter(Boolean).join(" ");

const skillCategories = [
  {
    id: "all",
    name: "All Skills",
  },
  {
    id: "frontend",
    name: "Frontend",
  },
  {
    id: "backend",
    name: "Backend & DB",
  },
  {
    id: "languages",
    name: "Languages",
  },
  {
    id: "tools",
    name: "Tools & Analytics",
  },
];

const skills = [
  // Frontend
  { name: "React.js", category: "frontend", icon: <FaReact className="text-[#61DAFB]" size={28} />, level: "Advanced", tag: "Library" },
  { name: "JavaScript", category: "frontend", icon: <FaJs className="text-[#F7DF1E]" size={28} />, level: "Advanced", tag: "Language" },
  { name: "Tailwind CSS", category: "frontend", icon: <SiTailwindcss className="text-[#06B6D4]" size={28} />, level: "Advanced", tag: "CSS Framework" },
  { name: "HTML5", category: "frontend", icon: <FaHtml5 className="text-[#E34F26]" size={28} />, level: "Expert", tag: "Markup" },
  { name: "CSS3", category: "frontend", icon: <FaCss3Alt className="text-[#1572B6]" size={28} />, level: "Expert", tag: "Styling" },
  { name: "Bootstrap", category: "frontend", icon: <SiBootstrap className="text-[#7952B3]" size={28} />, level: "Proficient", tag: "UI Framework" },
  
  // Backend & DB
  { name: "Node.js", category: "backend", icon: <FaNodeJs className="text-[#339933]" size={28} />, level: "Advanced", tag: "Runtime" },
  { name: "Express.js", category: "backend", icon: <SiExpress size={28} />, level: "Advanced", tag: "Framework" },
  { name: "MongoDB", category: "backend", icon: <SiMongodb className="text-[#47A248]" size={28} />, level: "Advanced", tag: "NoSQL DB" },
  { name: "MySQL", category: "backend", icon: <SiMysql className="text-[#4479A1]" size={28} />, level: "Proficient", tag: "RDBMS" },
  { name: "PostgreSQL", category: "backend", icon: <SiPostgresql className="text-[#336791]" size={28} />, level: "Proficient", tag: "RDBMS" },
  { name: "RESTful APIs", category: "backend", icon: <Server className="text-cyan-500" size={28} />, level: "Advanced", tag: "Architecture" },
  { name: "Postman & Thunder APIs", category: "backend", icon: <SiPostman className="text-[#FF6C37]" size={28} />, level: "Advanced", tag: "Testing" },

  // Languages
  { name: "Python", category: "languages", icon: <FaPython className="text-[#3776AB]" size={28} />, level: "Advanced", tag: "Language" },
  { name: "Java", category: "languages", icon: <FaJava className="text-[#ED8B00]" size={28} />, level: "Proficient", tag: "Language" },
  { name: "PHP", category: "languages", icon: <FaPhp className="text-[#777BB4]" size={28} />, level: "Intermediate", tag: "Web Scripting" },
  { name: ".NET (C#)", category: "languages", icon: <Terminal className="text-purple-500" size={28} />, level: "Basics", tag: "Framework" },

  // Tools & Analytics
  { name: "GitHub", category: "tools", icon: <FaGithub size={28} />, level: "Advanced", tag: "Version Control" },
  { name: "VS Code", category: "tools", icon: <Code2 className="text-[#007ACC]" size={28} />, level: "Expert", tag: "Editor" },
  { name: "Apache Tomcat", category: "tools", icon: <Server className="text-yellow-500" size={28} />, level: "Intermediate", tag: "Server" },
  { name: "XAMPP", category: "tools", icon: <Server className="text-orange-500" size={28} />, level: "Proficient", tag: "Local Server" },
];

function Skills() {
  const { isDark } = useTheme();
  const [activeTab, setActiveTab] = useState("all");

  const filteredSkills = activeTab === "all" 
    ? skills 
    : skills.filter((s) => s.category === activeTab);

  return (
    <section
      id="skills"
      className="relative py-24 sm:py-32 px-4 sm:px-6 md:px-10 lg:px-16 overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-mono mb-3 ${
            isDark
              ? "bg-cyan-950/60 border-cyan-500/30 text-cyan-300"
              : "bg-cyan-50 border-cyan-200 text-cyan-700 font-semibold"
          }`}>
            <Cpu size={12} />
            <span>TECHNICAL PROFICIENCY</span>
          </div>
          <h2 className={`text-3xl sm:text-5xl font-extrabold tracking-tight ${
            isDark ? "text-white" : "text-slate-900"
          }`}>
            Skills & <span className="bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent">Tech Stack</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-indigo-500 mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* Category Tabs Filter */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {skillCategories.map((cat) => (
            <motion.button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer ${
                activeTab === cat.id
                  ? "bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-lg shadow-cyan-500/25 border border-cyan-400/40"
                  : isDark
                  ? "bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700"
                  : "bg-white text-slate-600 hover:text-slate-900 border border-slate-200 hover:border-slate-300 shadow-sm"
              }`}
            >
              {cat.name}
            </motion.button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3.5 sm:gap-4"
        >
          {filteredSkills.map((skill, index) => (
            <motion.div
              layout
              key={skill.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, delay: index * 0.02 }}
              whileHover={{ y: -6, scale: 1.04 }}
              className="group relative cursor-default"
            >
              {/* Subtle hover glow */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 opacity-0 group-hover:opacity-100 blur-lg transition-all duration-300 pointer-events-none" />

              <div className={`relative h-full p-4 rounded-2xl border backdrop-blur-xl flex flex-col items-center justify-between text-center transition-all duration-300 shadow-md ${
                isDark
                  ? "bg-slate-900/70 border-slate-800 group-hover:border-cyan-500/50"
                  : "bg-white border-slate-200 group-hover:border-cyan-400 shadow-[0_4px_20px_rgba(0,0,0,0.03)] group-hover:shadow-[0_10px_25px_rgba(6,182,212,0.12)]"
              }`}>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 border group-hover:scale-110 transition-all duration-300 ${
                  isDark
                    ? "bg-slate-950 border-slate-800/80 group-hover:border-cyan-400/40"
                    : "bg-slate-50 border-slate-200 group-hover:border-cyan-300"
                }`}>
                  {skill.icon}
                </div>

                <h4 className={`text-xs sm:text-sm font-bold mb-1 transition-colors ${
                  isDark
                    ? "text-white group-hover:text-cyan-300"
                    : "text-slate-800 group-hover:text-cyan-600"
                }`}>
                  {skill.name}
                </h4>

                <div className="flex items-center gap-1.5 mt-1">
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                    isDark
                      ? "text-cyan-400/90 bg-cyan-950/60 border-cyan-500/20"
                      : "text-cyan-700 bg-cyan-50 border-cyan-200 font-medium"
                  }`}>
                    {skill.tag}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

>>>>>>> a0deadb (feat: initialize project structure with core components, theme context, and asset files)
      </div>
    </section>
  );
}

export default Skills;
