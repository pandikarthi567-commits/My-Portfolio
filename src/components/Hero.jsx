import React from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
<<<<<<< HEAD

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
=======
import {
  ArrowRight,
  Download,
  Mail,
  MapPin,
  Sparkles,
  Terminal,
  Layers,
  Code2,
  Database,
  Cpu,
} from "lucide-react";
import { FaReact, FaNodeJs, FaPython, FaGithub, FaLinkedin } from "react-icons/fa";
import { SiMongodb } from "react-icons/si";
import { useTheme } from "../context/ThemeContext";
import ResumePDF from "../assets/KARTHIK P RESUME.pdf";
import ProfileImg from "../assets/profile.jpg";

function Hero() {
  const { isDark } = useTheme();

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 sm:pt-36 sm:pb-24 px-4 sm:px-6 md:px-10 lg:px-16 overflow-hidden bg-radial-gradient"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 -left-40 w-96 h-96 bg-cyan-500/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 -right-40 w-[450px] h-[450px] bg-indigo-600/15 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute -bottom-20 left-1/3 w-80 h-80 bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* ========================================= */}
          {/* LEFT COLUMN: HERO HEADLINE & ACTIONS (7 cols) */}
          {/* ========================================= */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Status Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-mono mb-6 backdrop-blur-md shadow-sm ${
                isDark
                  ? "bg-cyan-950/60 border-cyan-500/30 text-cyan-300 shadow-cyan-950/40"
                  : "bg-cyan-50 border-cyan-200 text-cyan-700 font-semibold"
              }`}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500" />
              </span>
              <span>Available for Full-time Roles & Internships</span>
            </motion.div>

            {/* Subtitle intro */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className={`text-sm sm:text-base font-mono mb-2 ${
                isDark ? "text-cyan-400" : "text-cyan-600 font-semibold"
              }`}
            >
              &gt; Hello World, I'm
            </motion.p>

            {/* Main Name Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight leading-none mb-3"
            >
              <span className={isDark ? "text-white" : "text-slate-900"}>KARTHIK </span>
              <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 bg-clip-text text-transparent">
                P
              </span>
            </motion.h1>

            {/* Animated Typing Role */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.5 }}
              className="h-10 sm:h-12 flex items-center mb-6"
            >
              <h2 className={`text-xl sm:text-2xl md:text-3xl font-semibold flex items-center gap-2 ${
                isDark ? "text-slate-200" : "text-slate-800"
              }`}>
                <span className="text-cyan-400 font-mono">&gt;</span>
                <span className="bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent font-bold">
                  <TypeAnimation
                    sequence={[
                      "Full Stack Developer",
                      2000,
                      "MERN Stack Specialist",
                      2000,
                      "Python & AI Enthusiast",
                      2000,
                      "Software Developer",
                      2000,
                    ]}
                    speed={50}
                    repeat={Infinity}
                  />
                </span>
              </h2>
            </motion.div>

            {/* Professional Summary */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className={`text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl mb-8 ${
                isDark ? "text-slate-300" : "text-slate-600"
              }`}
            >
              Specializing in architecting full-stack web applications, scalable REST APIs, and AI-powered solutions using React, Node.js, Express, MongoDB, and Python. Focused on engineering high-impact, clean, and intuitive digital experiences.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.6 }}
              className="flex flex-wrap items-center gap-4 mb-10 w-full sm:w-auto"
            >
              {/* View Projects / View Work */}
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.06, y: -3 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
                className={`group relative w-full sm:w-auto px-7 py-3 rounded-full font-semibold text-sm flex items-center justify-center gap-2.5 transition-all duration-300 cursor-pointer backdrop-blur-md overflow-hidden ${
                  isDark
                    ? "text-white bg-slate-950/40 border border-purple-500/50 hover:border-transparent hover:bg-gradient-to-r hover:from-purple-600 hover:via-indigo-500 hover:to-cyan-400 hover:shadow-[0_0_30px_rgba(168,85,247,0.75)]"
                    : "text-slate-900 bg-white border border-slate-300 shadow-md hover:bg-gradient-to-r hover:from-purple-600 hover:to-indigo-600 hover:text-white hover:border-transparent hover:shadow-lg"
                }`}
              >
                <span>View Work</span>
                <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1.5" />
              </motion.a>

              {/* Contact Me */}
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.06, y: -3 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
                className={`group relative w-full sm:w-auto px-7 py-3 rounded-full font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer backdrop-blur-md overflow-hidden ${
                  isDark
                    ? "text-slate-200 bg-slate-950/40 border border-cyan-400/50 hover:border-cyan-400 hover:bg-cyan-400 hover:text-black hover:shadow-[0_0_30px_rgba(34,211,238,0.85)]"
                    : "text-cyan-900 bg-cyan-50 border border-cyan-300 shadow-md hover:bg-cyan-500 hover:text-white hover:border-transparent hover:shadow-lg"
                }`}
              >
                <Mail size={16} className={isDark ? "text-cyan-400 group-hover:text-black transition-colors duration-300" : "text-cyan-700 group-hover:text-white transition-colors duration-300"} />
                <span>Contact Me</span>
              </motion.a>

              {/* Download CV / Resume */}
              <motion.a
                href={ResumePDF}
                download="Karthik_P_Resume.pdf"
                whileHover={{ scale: 1.06, y: -3 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
                className={`group relative w-full sm:w-auto px-7 py-3 rounded-full font-semibold text-sm flex items-center justify-center gap-2.5 transition-all duration-300 cursor-pointer backdrop-blur-md overflow-hidden ${
                  isDark
                    ? "text-slate-300 bg-slate-950/40 border border-slate-700/80 hover:border-transparent hover:bg-gradient-to-r hover:from-cyan-500 hover:to-indigo-600 hover:text-white hover:shadow-[0_0_30px_rgba(6,182,212,0.75)]"
                    : "text-slate-700 bg-white border border-slate-300 shadow-md hover:bg-slate-900 hover:text-white hover:border-slate-900 hover:shadow-lg"
                }`}
              >
                <Download size={16} className="text-cyan-500 group-hover:text-white transition-colors duration-300 group-hover:-translate-y-0.5 transition-transform" />
                <span>Download Resume</span>
              </motion.a>
            </motion.div>

            {/* Quick Stats & Socials */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className={`pt-6 border-t w-full flex flex-wrap items-center justify-between gap-6 ${
                isDark ? "border-slate-800/80" : "border-slate-200"
              }`}
            >
              <div className="flex items-center gap-6 sm:gap-8">
                <div>
                  <p className="text-xl sm:text-2xl font-bold text-cyan-400">4+</p>
                  <p className={`text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}>Projects Built</p>
                </div>
                <div className={`w-px h-8 ${isDark ? "bg-slate-800" : "bg-slate-200"}`} />
                <div>
                  <p className="text-xl sm:text-2xl font-bold text-indigo-400">15+</p>
                  <p className={`text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}>Tech Stack Tools</p>
                </div>
                <div className={`w-px h-8 ${isDark ? "bg-slate-800" : "bg-slate-200"}`} />
                <div>
                  <p className="text-xl sm:text-2xl font-bold text-cyan-400">Intern</p>
                  <p className={`text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}>DCE Technology</p>
                </div>
              </div>

              {/* Social Icon Pills */}
              <div className="flex items-center gap-3">
                <motion.a
                  href="https://github.com/pandikarthi567-commits"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub Profile"
                  whileHover={{ scale: 1.15, rotate: 6 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-all duration-300 ${
                    isDark
                      ? "bg-slate-900/80 border-slate-800 text-slate-400 hover:text-cyan-300 hover:border-cyan-500/40 hover:bg-slate-800"
                      : "bg-white border-slate-200 text-slate-600 hover:text-cyan-600 hover:border-cyan-400 shadow-sm"
                  }`}
                >
                  <FaGithub size={17} />
                </motion.a>
                <motion.a
                  href="https://www.linkedin.com/in/karthik-p-55986a385/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Profile"
                  whileHover={{ scale: 1.15, rotate: -6 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-all duration-300 ${
                    isDark
                      ? "bg-slate-900/80 border-slate-800 text-slate-400 hover:text-cyan-300 hover:border-cyan-500/40 hover:bg-slate-800"
                      : "bg-white border-slate-200 text-slate-600 hover:text-cyan-600 hover:border-cyan-400 shadow-sm"
                  }`}
                >
                  <FaLinkedin size={17} />
                </motion.a>
                <motion.a
                  href="mailto:pandikarthi567@gmail.com"
                  aria-label="Send Email"
                  whileHover={{ scale: 1.15, rotate: 6 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-all duration-300 ${
                    isDark
                      ? "bg-slate-900/80 border-slate-800 text-slate-400 hover:text-cyan-300 hover:border-cyan-500/40 hover:bg-slate-800"
                      : "bg-white border-slate-200 text-slate-600 hover:text-cyan-600 hover:border-cyan-400 shadow-sm"
                  }`}
                >
                  <Mail size={17} />
                </motion.a>
              </div>
            </motion.div>

          </div>

          {/* ========================================= */}
          {/* RIGHT COLUMN: EXECUTIVE DEVELOPER CARD (5 cols) */}
          {/* ========================================= */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:col-span-5 flex justify-center lg:justify-end relative"
          >
            {/* Ambient Backlight for card */}
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 to-indigo-600/20 rounded-3xl blur-2xl transform -rotate-1 pointer-events-none" />

            {/* Main Interactive Showcase Glass Card */}
            <motion.div
              whileHover={{ y: -8, scale: 1.015 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className={`relative w-full max-w-sm sm:max-w-md rounded-3xl p-6 sm:p-7 shadow-2xl backdrop-blur-2xl overflow-hidden border transition-all duration-500 group ${
                isDark
                  ? "bg-gradient-to-b from-[#0e1628] to-[#070b14] border-cyan-500/20 shadow-cyan-950/30 hover:border-cyan-500/40"
                  : "bg-white border-slate-200 shadow-[0_20px_60px_rgba(0,0,0,0.08)] hover:border-cyan-400/60 hover:shadow-[0_25px_70px_rgba(6,182,212,0.12)]"
              }`}
            >
              
              {/* Top Card Header */}
              <div className={`flex items-center justify-between pb-4 border-b mb-6 ${
                isDark ? "border-slate-800/80" : "border-slate-100"
              }`}>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <div className={`flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-1 rounded-md border ${
                  isDark
                    ? "text-cyan-400/90 bg-cyan-950/60 border-cyan-500/30"
                    : "text-cyan-700 bg-cyan-50 border-cyan-200 font-semibold"
                }`}>
                  <Sparkles size={12} />
                  <span>Full Stack Profile</span>
                </div>
              </div>

              {/* Center Profile Visual */}
              <div className="relative flex flex-col items-center text-center my-2">
                {/* Avatar / Photo Showcase */}
                <div className="relative mb-5 group/avatar">
                  <div className="absolute -inset-2 rounded-2xl bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-500 opacity-50 blur-lg group-hover/avatar:opacity-90 transition duration-500" />
                  
                  <div className={`relative w-28 h-28 sm:w-32 sm:h-32 rounded-2xl p-1 shadow-2xl flex flex-col items-center justify-center overflow-hidden border-2 ${
                    isDark ? "bg-slate-950 border-cyan-400/40" : "bg-slate-100 border-cyan-500/40"
                  }`}>
                    <img
                      src={ProfileImg}
                      alt="Karthik P"
                      className="w-full h-full object-cover object-top rounded-xl group-hover/avatar:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Verified Badge */}
                  <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-cyan-500 to-indigo-600 text-slate-950 p-1.5 rounded-xl shadow-lg border border-slate-950">
                    <Code2 size={15} className="text-slate-950 font-bold" />
                  </div>
                </div>

                {/* Name & Title in Card */}
                <h3 className={`text-xl font-bold tracking-tight ${
                  isDark ? "text-white" : "text-slate-900"
                }`}>
                  Karthik P
                </h3>
                <p className={`text-xs font-mono mt-0.5 ${
                  isDark ? "text-cyan-400" : "text-cyan-600 font-semibold"
                }`}>
                  B.Sc Computer Science
                </p>
                <div className={`flex items-center gap-1.5 text-xs mt-2 ${
                  isDark ? "text-slate-400" : "text-slate-500"
                }`}>
                  <MapPin size={13} className={isDark ? "text-slate-500" : "text-slate-400"} />
                  <span>Virudhunagar, Tamil Nadu, India</span>
                </div>
              </div>

              {/* Floating Tech Chips Grid */}
              <div className={`grid grid-cols-2 gap-2.5 mt-6 pt-5 border-t ${
                isDark ? "border-slate-800/80" : "border-slate-100"
              }`}>
                <motion.div
                  whileHover={{ scale: 1.05, y: -2 }}
                  className={`flex items-center gap-2.5 p-2.5 rounded-xl border transition-all cursor-default ${
                    isDark
                      ? "bg-slate-900/60 border-slate-800/80 hover:border-cyan-500/30 text-white"
                      : "bg-slate-50 border-slate-200/80 hover:bg-white hover:border-cyan-400 text-slate-900 shadow-sm"
                  }`}
                >
                  <div className="w-7 h-7 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400">
                    <FaReact size={15} />
                  </div>
                  <div className="text-left">
                    <p className={`text-[11px] font-semibold ${isDark ? "text-white" : "text-slate-900"}`}>React.js</p>
                    <p className={`text-[9px] font-mono ${isDark ? "text-slate-400" : "text-slate-500"}`}>Frontend</p>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05, y: -2 }}
                  className={`flex items-center gap-2.5 p-2.5 rounded-xl border transition-all cursor-default ${
                    isDark
                      ? "bg-slate-900/60 border-slate-800/80 hover:border-emerald-500/30 text-white"
                      : "bg-slate-50 border-slate-200/80 hover:bg-white hover:border-emerald-400 text-slate-900 shadow-sm"
                  }`}
                >
                  <div className="w-7 h-7 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                    <FaNodeJs size={15} />
                  </div>
                  <div className="text-left">
                    <p className={`text-[11px] font-semibold ${isDark ? "text-white" : "text-slate-900"}`}>Node & Express</p>
                    <p className={`text-[9px] font-mono ${isDark ? "text-slate-400" : "text-slate-500"}`}>Backend</p>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05, y: -2 }}
                  className={`flex items-center gap-2.5 p-2.5 rounded-xl border transition-all cursor-default ${
                    isDark
                      ? "bg-slate-900/60 border-slate-800/80 hover:border-green-500/30 text-white"
                      : "bg-slate-50 border-slate-200/80 hover:bg-white hover:border-green-400 text-slate-900 shadow-sm"
                  }`}
                >
                  <div className="w-7 h-7 rounded-lg bg-green-500/10 flex items-center justify-center text-green-400">
                    <SiMongodb size={15} />
                  </div>
                  <div className="text-left">
                    <p className={`text-[11px] font-semibold ${isDark ? "text-white" : "text-slate-900"}`}>MongoDB</p>
                    <p className={`text-[9px] font-mono ${isDark ? "text-slate-400" : "text-slate-500"}`}>Database</p>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05, y: -2 }}
                  className={`flex items-center gap-2.5 p-2.5 rounded-xl border transition-all cursor-default ${
                    isDark
                      ? "bg-slate-900/60 border-slate-800/80 hover:border-yellow-500/30 text-white"
                      : "bg-slate-50 border-slate-200/80 hover:bg-white hover:border-yellow-400 text-slate-900 shadow-sm"
                  }`}
                >
                  <div className="w-7 h-7 rounded-lg bg-yellow-500/10 flex items-center justify-center text-yellow-400">
                    <FaPython size={15} />
                  </div>
                  <div className="text-left">
                    <p className={`text-[11px] font-semibold ${isDark ? "text-white" : "text-slate-900"}`}>Python & AI</p>
                    <p className={`text-[9px] font-mono ${isDark ? "text-slate-400" : "text-slate-500"}`}>ML Models</p>
                  </div>
                </motion.div>
              </div>

              {/* Bottom Card Footer Status */}
              <div className={`mt-5 p-3 rounded-xl border flex items-center justify-between text-xs ${
                isDark
                  ? "bg-cyan-950/40 border-cyan-500/20"
                  : "bg-slate-50 border-slate-200"
              }`}>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                  <span className={`font-medium text-[11px] ${
                    isDark ? "text-slate-300" : "text-slate-700"
                  }`}>
                    DCE Technology Intern
                  </span>
                </div>
                <span className="text-cyan-500 font-mono text-[10px] font-semibold">MERN Stack</span>
              </div>

            </motion.div>
          </motion.div>

>>>>>>> a0deadb (feat: initialize project structure with core components, theme context, and asset files)
        </div>
      </div>
    </section>
  );
}

export default Hero;
