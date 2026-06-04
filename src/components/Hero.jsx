import React from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { ArrowRight, Mail } from "lucide-react";

function Hero() {
  return (
    <section
      id="home"
      className="
        min-h-screen
        flex
        items-center
        pt-28
        md:pt-32
        relative
        overflow-hidden
      "
    >
      {/* Background Glow */}
      <div className="absolute top-20 right-0 w-125 h-125 bg-purple-600/20 blur-[150px] rounded-full" />

      <div className="absolute bottom-0 left-0 w-100 h-100 bg-cyan-500/10 blur-[150px] rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-15 lg:px-20">
        <div className="max-w-4xl lg:ml-20">

          {/* Greeting */}
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="
              text-cyan-400
              text-xl
              md:text-2xl
              font-semibold
              mb-5
            "
          >
            Hello, I'm
          </motion.h3>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.2,
            }}
            className="
              text-5xl
              sm:text-6xl
              md:text-7xl
              lg:text-6xl
              font-semibold
              leading-none
              bg-linear-to-r
              from-blue-100
              via-purple-900
              to-purple-600
              bg-clip-text
              text-transparent
            "
          >
            KARTHIK P
          </motion.h1>

          <motion.h2
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ delay: 0.5 }}
  className="
    mt-5
    text-2xl
    md:text-3xl
    lg:text-4xl
    font-semibold
    text-white
    flex
    flex-wrap
    gap-2
  "
>
  <span
    className="
      bg-linear-to-r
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
      ]}
      speed={50}
      repeat={Infinity}
    />
  </span>
</motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="
              mt-8
              text-lg
              md:text-xl
              text-slate-300
              leading-relaxed
              max-w-2xl
            "
          >
            Building smart, scalable full stack web applications
            and AI-powered solutions with modern technologies.
          </motion.p>

          {/* Buttons */}
<motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 1 }}
  className="
    flex
    flex-wrap
    gap-5
    mt-12
  "
>
  {/* View Work Button */}
  <motion.a
    href="#projects"
    whileHover={{
      scale: 1.05,
      y: -5,
    }}
    whileTap={{
      scale: 0.95,
    }}
    className="
      group
      relative
      overflow-hidden
      px-10
      py-4
      rounded-full
      font-semibold
      text-lg
      text-white
      border
      border-purple-500
      flex
      items-center
      gap-3
      transition-all
      duration-300
      hover:shadow-[0_0_25px_rgba(168,85,247,0.7)]
    "
  >
    {/* Animated Background */}
    <span
      className="
        absolute
        inset-0
        bg-linear-to-r
        from-purple-600
        to-cyan-500
        translate-y-full
        group-hover:translate-y-0
        transition-transform
        duration-500
        -z-10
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

  {/* Contact Button */}
  <motion.a
    href="#contact"
    whileHover={{
      scale: 1.05,
      y: -5,
    }}
    whileTap={{
      scale: 0.95,
    }}
    className="
      group
      relative
      overflow-hidden
      px-10
      py-4
      rounded-full
      font-semibold
      text-lg
      text-white
      border
      border-cyan-400
      flex
      items-center
      gap-3
      transition-all
      duration-300
      hover:text-black
      hover:shadow-[0_0_25px_rgba(34,211,238,0.7)]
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