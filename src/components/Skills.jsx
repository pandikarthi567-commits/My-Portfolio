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
      </div>
    </section>
  );
}

export default Skills;
