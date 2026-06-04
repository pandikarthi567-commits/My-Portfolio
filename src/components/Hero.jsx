import React from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

import {
  ArrowRight,
  Mail,
} from "lucide-react";

/* ========================================= */
/* COMPONENT */
/* ========================================= */

function Hero() {
  return (
    <section
      id="home"
      className="
        relative
        overflow-hidden

        min-h-screen

        flex
        items-center

        pt-28
        sm:pt-32
        md:pt-36

        px-4
        sm:px-6
        md:px-10
        lg:px-16

        bg-gradient-to-br
        from-[#050816]
        via-[#07071d]
        to-[#12061f]
      "
    >
      {/* ========================================= */}
      {/* BACKGROUND GLOW EFFECTS */}
      {/* ========================================= */}

      <div
        className="
          absolute
          top-10
          right-[-100px]

          w-[280px]
          h-[280px]

          sm:w-[380px]
          sm:h-[380px]

          md:w-[500px]
          md:h-[500px]

          bg-purple-600/20
          blur-[140px]
          rounded-full
        "
      />

      <div
        className="
          absolute
          bottom-[-100px]
          left-[-100px]

          w-[250px]
          h-[250px]

          sm:w-[350px]
          sm:h-[350px]

          bg-cyan-500/10
          blur-[140px]
          rounded-full
        "
      />

      {/* ========================================= */}
      {/* MAIN CONTENT */}
      {/* ========================================= */}

      <div
        className="
          relative
          z-10
          w-full
          max-w-7xl
          mx-auto
        "
      >
        <div
          className="
            max-w-4xl
            lg:ml-10
          "
        >
          {/* ========================================= */}
          {/* GREETING */}
          {/* ========================================= */}

          <motion.h3
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.5,
            }}
            className="
              text-cyan-400

              text-lg
              sm:text-xl
              md:text-2xl

              font-semibold
              mb-4
            "
          >
            Hello, I'm
          </motion.h3>

          {/* ========================================= */}
          {/* NAME */}
          {/* ========================================= */}

          <motion.h1
            initial={{
              opacity: 0,
              y: 25,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: 0.2,
            }}
            className="
              text-5xl
              sm:text-6xl
              md:text-7xl
              lg:text-8xl

              font-black
              leading-none

              bg-gradient-to-r
              from-blue-100
              via-cyan-300
              to-purple-500

              bg-clip-text
              text-transparent
            "
          >
            KARTHIK P
          </motion.h1>

          {/* ========================================= */}
          {/* TYPE ANIMATION */}
          {/* ========================================= */}

          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              delay: 0.5,
            }}
            className="
              mt-5
            "
          >
            <h2
              className="
                text-xl
                sm:text-2xl
                md:text-3xl
                lg:text-4xl

                font-semibold

                flex
                flex-wrap
                items-center

                min-h-[50px]
              "
            >
              <span
                className="
                  bg-gradient-to-r
                  from-cyan-200
                  to-purple-400
                  bg-clip-text
                  text-transparent
                "
              >
                <TypeAnimation
                  sequence={[
                    "Full Stack Developer",
                    2000,
                    "Software Developer",
                    2000,
                    "MERN Stack Developer",
                    2000,
                  ]}
                  speed={50}
                  repeat={Infinity}
                />
              </span>
            </h2>
          </motion.div>

          {/* ========================================= */}
          {/* DESCRIPTION */}
          {/* ========================================= */}

          <motion.p
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              delay: 0.8,
            }}
            className="
              mt-7

              text-base
              sm:text-lg
              md:text-xl

              text-slate-300

              leading-relaxed

              max-w-2xl
            "
          >
            Building smart, scalable full stack
            web applications and AI-powered
            solutions with modern technologies.
          </motion.p>

          {/* ========================================= */}
          {/* BUTTONS */}
          {/* ========================================= */}

          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 1,
            }}
            className="
              flex
              flex-col
              sm:flex-row

              items-start
              sm:items-center

              gap-5

              mt-10
              sm:mt-12
            "
          >
            {/* ========================================= */}
            {/* VIEW WORK BUTTON */}
            {/* ========================================= */}

            <motion.a
              href="#projects"

              whileHover={{
                scale: 1.05,
                y: -4,
              }}

              whileTap={{
                scale: 0.92,
              }}

              transition={{
                type: "spring",
                stiffness: 300,
              }}

              className="
                group
                relative
                overflow-hidden

                w-full
                sm:w-auto

                px-8
                sm:px-10

                py-4

                rounded-full

                font-semibold
                text-base
                sm:text-lg

                text-white

                border
                border-purple-500

                flex
                items-center
                justify-center

                gap-3

                transition-all
                duration-300

                hover:shadow-[0_0_30px_rgba(168,85,247,0.7)]
              "
            >
              {/* Animated Background */}

              <span
                className="
                  absolute
                  inset-0

                  bg-gradient-to-r
                  from-purple-600
                  to-cyan-500

                  translate-y-full
                  group-hover:translate-y-0

                  transition-transform
                  duration-500

                  -z-10
                "
              />

              {/* Ripple Animation */}

              <span
                className="
                  absolute
                  inset-0
                  rounded-full

                  opacity-0
                  group-active:opacity-100

                  bg-white/20
                  scale-0
                  group-active:scale-150

                  transition-all
                  duration-500
                "
              />

              View Work

              <ArrowRight
                size={20}
                className="
                  transition-transform
                  duration-300

                  group-hover:translate-x-2
                "
              />
            </motion.a>

            {/* ========================================= */}
            {/* CONTACT BUTTON */}
            {/* ========================================= */}

            <motion.a
              href="#contact"

              whileHover={{
                scale: 1.05,
                y: -4,
              }}

              whileTap={{
                scale: 0.92,
              }}

              transition={{
                type: "spring",
                stiffness: 300,
              }}

              className="
                group
                relative
                overflow-hidden

                w-full
                sm:w-auto

                px-8
                sm:px-10

                py-4

                rounded-full

                font-semibold
                text-base
                sm:text-lg

                text-white

                border
                border-cyan-400

                flex
                items-center
                justify-center

                gap-3

                transition-all
                duration-300

                hover:text-black

                hover:shadow-[0_0_30px_rgba(34,211,238,0.7)]
              "
            >
              {/* Animated Background */}

              <span
                className="
                  absolute
                  inset-0

                  bg-cyan-400

                  scale-x-0
                  origin-left

                  group-hover:scale-x-100

                  transition-transform
                  duration-500

                  -z-10
                "
              />

              {/* Click Ripple */}

              <span
                className="
                  absolute
                  inset-0
                  rounded-full

                  opacity-0
                  group-active:opacity-100

                  bg-white/20
                  scale-0
                  group-active:scale-150

                  transition-all
                  duration-500
                "
              />

              <Mail
                size={18}
                className="
                  transition-transform
                  duration-300

                  group-hover:rotate-12
                "
              />

              Contact Me
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
