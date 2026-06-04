import React from "react";
import { motion } from "framer-motion";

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

import {
  SiMongodb,
  SiMysql,
  SiBootstrap,
} from "react-icons/si";

import {
  Database,
  Code2,
  Server,
} from "lucide-react";

const ICON_SIZE = 32;

const skillCategories = [
  {
    title: "Programming Languages",
    skills: [
      { name: "Java", icon: <FaJava size={ICON_SIZE} /> },
      { name: "Python", icon: <FaPython size={ICON_SIZE} /> },
      { name: "C", icon: <Code2 size={ICON_SIZE} /> },
      { name: "PHP", icon: <FaPhp size={ICON_SIZE} /> },
      { name: ".NET (Basics)", icon: <Code2 size={ICON_SIZE} /> },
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
      { name: "Express JS", icon: <Server size={ICON_SIZE} /> },
      { name: "REST APIs", icon: <Database size={ICON_SIZE} /> },
      { name: "Bootstrap", icon: <SiBootstrap size={ICON_SIZE} /> },
      { name: "Tailwind CSS", icon: <Code2 size={ICON_SIZE} /> },
    ],
  },

  {
    title: "Database",
    skills: [
      { name: "MySQL", icon: <SiMysql size={ICON_SIZE} /> },
      { name: "MongoDB", icon: <SiMongodb size={ICON_SIZE} /> },
    ],
  },

  {
    title: "Tools & Platforms",
    skills: [
      { name: "VS Code", icon: <Code2 size={ICON_SIZE} /> },
      { name: "Apache Tomcat", icon: <Server size={ICON_SIZE} /> },
      { name: "XAMPP", icon: <Server size={ICON_SIZE} /> },
      { name: "GitHub", icon: <FaGithub size={ICON_SIZE} /> },
    ],
  },

  {
    title: "Data Analytics",
    skills: [
      { name: "Excel", icon: <Database size={ICON_SIZE} /> },
      { name: "Pandas", icon: <FaPython size={ICON_SIZE} /> },
    ],
  },
];

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

function Skills() {
  return (
    <section
      id="skills"
      className="
        min-h-screen
        py-20
        px-6
        md:px-10
        bg-[#07071d]
      "
    >
      <div className="max-w-5xl mx-auto">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Skills
          </h2>

          <div className="w-20 h-1 bg-cyan-400 mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* Skill Categories */}
        {skillCategories.map((category, categoryIndex) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: categoryIndex * 0.1 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            {/* Category Title */}
            <h3
              className="
                text-xl
                md:text-2xl
                font-bold
                text-white
                mb-6
                border-l-4
                border-cyan-400
                pl-3
              "
            >
              {category.title}
            </h3>

            {/* Skills Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
              {category.skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.04,
                  }}
                  whileHover={{
                    y: -5,
                    scale: 1.03,
                  }}
                  className="relative group cursor-pointer"
                >
                  {/* Glow */}
                  <div
                    className="
                      absolute
                      inset-0
                      rounded-xl
                      bg-linear-to-r
                      from-cyan-500
                      via-blue-500
                      to-purple-500
                      blur-lg
                      opacity-0
                      group-hover:opacity-25
                      transition-all
                      duration-300
                    "
                  />

                  {/* Card */}
                  <div
                    className="
                      relative
                      bg-[#090924]
                      border
                      border-cyan-500/10
                      rounded-xl
                      h-30
                      flex
                      flex-col
                      justify-center
                      items-center
                      gap-3
                      transition-all
                      duration-300
                      hover:border-cyan-400/40
                      hover:shadow-[0_0_20px_rgba(34,211,238,0.2)]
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
                        md:text-sm
                        font-semibold
                        px-2
                        leading-tight
                      "
                    >
                      {skill.name}
                    </h4>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Skills;