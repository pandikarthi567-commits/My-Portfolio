import React from "react";
import { motion } from "framer-motion";
import photo from "../assets/photo.jpeg";
import Resume from "../assets/Karthik Resume3.pdf";

function About() {
  return (
    <section
      id="about"
      className="
        min-h-screen
        flex
        items-center
        py-20
        px-6
        md:px-12
        lg:px-20
      "
    >
      <div className="max-w-7xl mx-auto w-full">

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            About <span className="text-cyan-400">Me</span>
          </h2>

          <div className="w-20 h-1 bg-cyan-400 mx-auto mt-3 rounded-full" />
        </motion.div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

  {/* LEFT IMAGE */}
  <motion.div
    initial={{ opacity: 0, x: -80 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.8 }}
    viewport={{ once: true }}
    className="flex justify-center"
  >
    <div className="relative group">

      {/* Neon Border */}
      <div className="
        absolute
        -inset-3
        rounded-3xl
        bg-linear-to-r
        from-cyan-400
        via-blue-500
        to-purple-500
        blur-lg
        opacity-50
        group-hover:opacity-80
        transition-all
        duration-500
      "></div>

      {/* Spotlight */}
      <div className="
        absolute
        top-0
        left-1/2
        -translate-x-1/2
        w-40
        h-40
        bg-white/40
        blur-3xl
        rounded-full
        z-10
      "></div>

      {/* Image Container */}
      <div className="
        relative
        bg-black
        rounded-3xl
        overflow-hidden
        border border-cyan-400/40
        shadow-[0_0_30px_rgba(0,255,255,0.4)]
      ">
        <img
          src={photo} // import photo from assets
          alt="Karthik"
          className="
            w-[320px]
            md:w-95
            lg:w-105
            h-125
            object-cover
            object-center
            transition-transform
            duration-500
            group-hover:scale-105
          "
        />
      </div>

    </div>
  </motion.div>
          {/* RIGHT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-white"
          >

            <h3 className="text-2xl md:text-3xl font-bold text-cyan-400 mb-5">
              Passionate about building full stack AI applications
            </h3>

            <p className="text-slate-300 leading-relaxed mb-4">
              I’m currently completed Bsc computer science and I specialize in MERN Stack development,Python, and Machine Learning.
              I enjoy building scalable, modern, and intelligent web applications
              using React, Node.js, Express, and MongoDB and also interested in Software Development.
            </p>

            <p className="text-slate-300 leading-relaxed mb-6">
              I’m passionate about solving real-world problems using code and AI.
            </p>

            {/* Info */}
            <div className="space-y-2 text-sm md:text-base mb-8">
              <p><span className="text-cyan-400">Name:</span> Karthik P</p>
              <p><span className="text-cyan-400">Email:</span> pandikarthi567@gmail.com</p>
              <p><span className="text-cyan-400">Location:</span> Virudhunagar, Tamil Nadu, India</p>
            </div>

            {/* Button */}
            <motion.a
              href={ Resume }   
              download
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="
                inline-block
                px-8
                py-3
                rounded-full
                border
                border-purple-500
                text-white
                font-semibold
                relative
                overflow-hidden
                group
              "
            >
              {/* hover glow */}
              <span className="
                absolute
                inset-0
                bg-linear-to-r
                from-purple-600
                to-cyan-500
                scale-x-0
                group-hover:scale-x-100
                origin-left
                transition-transform
                duration-500
                -z-10
              " />

              Download CV
            </motion.a>

          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;
