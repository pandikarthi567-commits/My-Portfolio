import React from "react";
import { motion } from "framer-motion";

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
  },
];

function Experience() {
  return (
    <section
      id="experience"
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

export default Experience;