import React from "react";
import { motion } from "framer-motion";

const educationData = [
  {
    period: "2023 - 2026",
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
    ],
  },
];

function Education() {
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