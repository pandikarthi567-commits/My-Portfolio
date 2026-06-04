import {
  GitBranch,
  ExternalLink,
  CheckCircle,
} from "lucide-react";

const projects = [
  {
    id: 1,

    title: "Job Portal With Resume Screening Service",

    description: [
      "Developed a full-stack MERN web application to automate job posting, resume screening and interview scheduling.",

      "Integrated a Python-based NLP system to rank candidates using similarity scoring.",

      "Implemented role-based authentication, resume builder with PDF generation, and email notifications.",
    ],

    tech: [
      "React",
      "Node.js",
      "MongoDB",
      "Python",
    ],

    github:
      "https://github.com/23aucs032-spec/Job-Portal",

    live: "#",

    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 2,

    title: "Machine Learning App",

    description: [
      "Streamlit based machine learning prediction web application with real-time output.",

      "Developed a Python-based web application using Streamlit for real-time predictions.",

      "Integrated a pre-trained machine learning model with preprocessing for accurate results.",

      "Designed a modern and interactive UI for better user experience.",
    ],

    tech: [
      "Python",
      "Streamlit",
      "Pandas",
      "ML",
    ],

    github:
      "https://github.com/pandikarthi567-commits/Streamlit-app",

    live:
      "https://machinelearningmodel1.streamlit.app/",

    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop",
  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="max-w-7xl mx-auto px-6 py-24"
    >

      {/* Heading */}
      <div className="text-center mb-20">

        <p className="text-cyan-400 uppercase tracking-[5px] text-sm mb-4">
          Portfolio
        </p>

        <h2 className="text-5xl md:text-6xl font-black text-white">
          Featured Projects
        </h2>

        <div className="w-28 h-0.5 bg-cyan-400 mx-auto mt-5 rounded-full" />

      </div>

      {/* Projects */}
      <div className="flex flex-col gap-14">

        {projects.map((project, index) => (

          <div
            key={project.id}
            className="
              group
              relative
              rounded-4xl
              p-px
              bg-linear-to-r
              from-cyan-500/40
              to-purple-500/30
              hover:from-cyan-400
              hover:to-cyan-300
              transition-all
              duration-700
              hover:-translate-y-2
            "
          >

            {/* Main Card */}
            <div
              className="
                relative
                grid
                lg:grid-cols-2
                gap-10
                items-center
                bg-[#0b0f19]/95
                backdrop-blur-xl
                rounded-4xl
                overflow-hidden
                p-6
                md:p-10
              "
            >

              {/* Hover Glow */}
              <div
                className="
                  absolute
                  inset-0
                  opacity-0
                  group-hover:opacity-100
                  transition
                  duration-700
                  bg-linear-to-r
                  from-cyan-500/5
                  to-purple-500/5
                "
              />

              {/* LEFT IMAGE */}
              <div className="relative overflow-hidden rounded-3xl">

                <div className="absolute inset-0 bg-cyan-500/20 blur-3xl opacity-20 group-hover:opacity-40 transition duration-700" />

                <img
                  src={project.image}
                  alt={project.title}
                  className={`
                    relative
                    z-10
                    w-full
                    h-80
                    object-cover
                    rounded-3xl
                    transition-all
                    duration-700
                    group-hover:scale-105
                    ${
                      index % 2 === 0
                        ? "-rotate-2"
                        : "rotate-2"
                    }
                  `}
                />

              </div>

              {/* RIGHT CONTENT */}
              <div className="relative z-10">

                <p className="text-cyan-400 uppercase tracking-[4px] text-sm mb-4">
                  Case Study
                </p>

                <h3 className="text-4xl font-bold text-white mb-8 leading-tight">
                  {project.title}
                </h3>

                {/* DESCRIPTION */}
                <ul className="space-y-5 mb-8">

                  {project.description.map((point, i) => (

                    <li
                      key={i}
                      className="
                        flex
                        items-start
                        gap-4
                        text-gray-300
                        leading-8
                        group/item
                      "
                    >

                      <CheckCircle
                        size={20}
                        className="
                          text-cyan-400
                          mt-1
                          min-w-5
                          group-hover/item:scale-110
                          transition
                        "
                      />

                      <span className="group-hover/item:text-white transition">
                        {point}
                      </span>

                    </li>

                  ))}

                </ul>

                {/* TECH STACK */}
                <div className="flex flex-wrap gap-3 mb-8">

                  {project.tech.map((tech, i) => (

                    <span
                      key={i}
                      className="
                        px-4
                        py-2
                        rounded-full
                        bg-cyan-500/10
                        border
                        border-cyan-400/20
                        text-cyan-300
                        text-sm
                        hover:bg-cyan-500/20
                        hover:scale-105
                        transition-all
                        duration-300
                      "
                    >
                      {tech}
                    </span>

                  ))}

                </div>

                {/* BUTTONS */}
                <div className="flex flex-wrap gap-5">

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="
                      flex
                      items-center
                      gap-2
                      px-6
                      py-3
                      rounded-full
                      bg-white
                      text-black
                      font-semibold
                      hover:scale-105
                      transition-all
                      duration-300
                    "
                  >

                    <GitBranch size={18} />

                    GitHub

                  </a>

                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="
                      flex
                      items-center
                      gap-2
                      px-6
                      py-3
                      rounded-full
                      border
                      border-white/20
                      text-white
                      hover:bg-white
                      hover:text-black
                      transition-all
                      duration-300
                    "
                  >

                    <ExternalLink size={18} />

                    Live Demo

                  </a>

                </div>

              </div>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Projects;