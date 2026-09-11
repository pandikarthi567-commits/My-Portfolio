import React from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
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
import { SiMongodb, SiMysql } from "react-icons/si";
import { useTheme } from "../context/ThemeContext";
import ResumePDF from "../../public/";
import ProfileImg from "../assets/profile.jpg";

// Safe clsx helper to prevent any runtime ReferenceError
const clsx = (...classes) => classes.flat().filter(Boolean).join(" ");

function Hero() {
  const { isDark } = useTheme();

  return (
    <section
      id="home"
      className={clsx('relative', 'min-h-screen', 'flex', 'items-center', 'justify-center', 'pt-28', 'pb-16', 'sm:pt-36', 'sm:pb-24', 'px-4', 'sm:px-6', 'md:px-10', 'lg:px-16', 'overflow-hidden', 'bg-radial-gradient')}
    >
      {/* Background ambient lighting */}
      <div className={clsx('absolute', 'top-1/4', '-left-40', 'w-96', 'h-96', 'bg-cyan-500/15', 'rounded-full', 'blur-[140px]', 'pointer-events-none')} />
      <div className={clsx('absolute', 'top-1/3', '-right-40', 'w-[450px]', 'h-[450px]', 'bg-indigo-600/15', 'rounded-full', 'blur-[160px]', 'pointer-events-none')} />
      <div className={clsx('absolute', '-bottom-20', 'left-1/3', 'w-80', 'h-80', 'bg-purple-600/10', 'rounded-full', 'blur-[140px]', 'pointer-events-none')} />

      {/* Grid pattern overlay */}
      <div className={clsx('absolute', 'inset-0', 'bg-grid-pattern', 'opacity-30', 'pointer-events-none')} />

      <div className={clsx('relative', 'z-10', 'w-full', 'max-w-7xl', 'mx-auto')}>
        <div className={clsx('grid', 'grid-cols-1', 'lg:grid-cols-12', 'gap-12', 'lg:gap-8', 'items-center')}>
          
          {/* ========================================= */}
          {/* LEFT COLUMN: HERO HEADLINE & ACTIONS (7 cols) */}
          {/* ========================================= */}
          <div className={clsx('lg:col-span-7', 'flex', 'flex-col', 'items-start', 'text-left')}>
            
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
              <span className={clsx('relative', 'flex', 'h-2', 'w-2')}>
                <span className={clsx('animate-ping', 'absolute', 'inline-flex', 'h-full', 'w-full', 'rounded-full', 'bg-cyan-400', 'opacity-75')} />
                <span className={clsx('relative', 'inline-flex', 'rounded-full', 'h-2', 'w-2', 'bg-cyan-500')} />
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
              className={clsx('text-4xl', 'sm:text-6xl', 'md:text-7xl', 'font-black', 'tracking-tight', 'leading-none', 'mb-3')}
            >
              <span className={isDark ? "text-white" : "text-slate-900"}>KARTHIK </span>
              <span className={clsx('bg-gradient-to-r', 'from-cyan-400', 'via-sky-400', 'to-indigo-500', 'bg-clip-text', 'text-transparent')}>
                P
              </span>
            </motion.h1>

            {/* Animated Typing Role */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.5 }}
              className={clsx('h-10', 'sm:h-12', 'flex', 'items-center', 'mb-6')}
            >
              <h2 className={`text-xl sm:text-2xl md:text-3xl font-semibold flex items-center gap-2 ${
                isDark ? "text-slate-200" : "text-slate-800"
              }`}>
                <span className={clsx('text-cyan-400', 'font-mono')}>&gt;</span>
                <span className={clsx('bg-gradient-to-r', 'from-cyan-400', 'to-indigo-500', 'bg-clip-text', 'text-transparent', 'font-bold')}>
                  <TypeAnimation
                    sequence={[
                      "Software Developer",
                      2000,
                      "C# & .NET Developer",
                      2000,
                      "SQL & Oracle Database Specialist",
                      2000,
                      "Full Stack Developer (MERN)",
                      2000,
                      "Python & AI Enthusiast",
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
              Software & Full-Stack Developer specializing in <strong className={isDark ? "text-cyan-300" : "text-cyan-700"}>C#, .NET, SQL & Oracle databases</strong>, and the <strong className={isDark ? "text-indigo-300" : "text-indigo-700"}>MERN stack</strong>. Experienced in designing complex queries, joins, stored procedures, building Windows desktop applications, and engineering scalable REST APIs with AI integrations.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.6 }}
              className={clsx('flex', 'flex-wrap', 'items-center', 'gap-4', 'mb-10', 'w-full', 'sm:w-auto')}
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
                <ArrowRight size={17} className={clsx('transition-transform', 'duration-300', 'group-hover:translate-x-1.5')} />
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
                <Download size={16} className={clsx('text-cyan-500', 'group-hover:text-white', 'transition-colors', 'duration-300', 'group-hover:-translate-y-0.5', 'transition-transform')} />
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
              <div className={clsx('flex', 'items-center', 'gap-6', 'sm:gap-8')}>
                <div>
                  <p className={clsx('text-xl', 'sm:text-2xl', 'font-bold', 'text-cyan-400')}>4+</p>
                  <p className={`text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}>Projects Built</p>
                </div>
                <div className={`w-px h-8 ${isDark ? "bg-slate-800" : "bg-slate-200"}`} />
                <div>
                  <p className={clsx('text-xl', 'sm:text-2xl', 'font-bold', 'text-indigo-400')}>15+</p>
                  <p className={`text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}>Tech Stack Tools</p>
                </div>
                <div className={`w-px h-8 ${isDark ? "bg-slate-800" : "bg-slate-200"}`} />
                <div>
                  <p className={clsx('text-xl', 'sm:text-2xl', 'font-bold', 'text-cyan-400')}>Full-time</p>
                  <p className={`text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}>NavaNala Tech</p>
                </div>
              </div>

              {/* Social Icon Pills */}
              <div className={clsx('flex', 'items-center', 'gap-3')}>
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
            className={clsx('lg:col-span-5', 'flex', 'justify-center', 'lg:justify-end', 'relative')}
          >
            {/* Ambient Backlight for card */}
            <div className={clsx('absolute', 'inset-0', 'bg-gradient-to-tr', 'from-cyan-500/20', 'to-indigo-600/20', 'rounded-3xl', 'blur-2xl', 'transform', '-rotate-1', 'pointer-events-none')} />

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
                <div className={clsx('flex', 'items-center', 'gap-2')}>
                  <div className={clsx('w-3', 'h-3', 'rounded-full', 'bg-red-500/80')} />
                  <div className={clsx('w-3', 'h-3', 'rounded-full', 'bg-yellow-500/80')} />
                  <div className={clsx('w-3', 'h-3', 'rounded-full', 'bg-green-500/80')} />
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
              <div className={clsx('relative', 'flex', 'flex-col', 'items-center', 'text-center', 'my-2')}>
                {/* Avatar / Photo Showcase */}
                <div className={clsx('relative', 'mb-5', 'group/avatar')}>
                  <div className={clsx('absolute', '-inset-2', 'rounded-2xl', 'bg-gradient-to-r', 'from-cyan-500', 'via-indigo-500', 'to-purple-500', 'opacity-50', 'blur-lg', 'group-hover/avatar:opacity-90', 'transition', 'duration-500')} />
                  
                  <div className={`relative w-28 h-28 sm:w-32 sm:h-32 rounded-2xl p-1 shadow-2xl flex flex-col items-center justify-center overflow-hidden border-2 ${
                    isDark ? "bg-slate-950 border-cyan-400/40" : "bg-slate-100 border-cyan-500/40"
                  }`}>
                    <img
                      src={ProfileImg}
                      alt="Karthik P"
                      className={clsx('w-full', 'h-full', 'object-cover', 'object-top', 'rounded-xl', 'group-hover/avatar:scale-105', 'transition-transform', 'duration-500')}
                    />
                  </div>

                  {/* Verified Badge */}
                  <div className={clsx('absolute', '-bottom-2', '-right-2', 'bg-gradient-to-r', 'from-cyan-500', 'to-indigo-600', 'text-slate-950', 'p-1.5', 'rounded-xl', 'shadow-lg', 'border', 'border-slate-950')}>
                    <Code2 size={15} className={clsx('text-slate-950', 'font-bold')} />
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

              {/* Floating Tech Chips Grid (Showcasing Core Stacks including SQL Databases) */}
              <div className={`grid grid-cols-2 gap-2 mt-5 pt-4 border-t ${
                isDark ? "border-slate-800/80" : "border-slate-100"
              }`}>
                {/* C# & .NET */}
                <motion.div
                  whileHover={{ scale: 1.04, y: -2 }}
                  className={`flex items-center gap-2.5 p-2 rounded-xl border transition-all cursor-default ${
                    isDark
                      ? "bg-slate-900/60 border-slate-800/80 hover:border-purple-500/40 text-white"
                      : "bg-slate-50 border-slate-200/80 hover:bg-white hover:border-purple-400 text-slate-900 shadow-sm"
                  }`}
                >
                  <div className={clsx('w-7', 'h-7', 'rounded-lg', 'bg-purple-500/10', 'flex', 'items-center', 'justify-center', 'text-purple-400', 'flex-shrink-0')}>
                    <Terminal size={15} />
                  </div>
                  <div className={clsx('text-left', 'min-w-0')}>
                    <p className={`text-[11px] font-semibold truncate ${isDark ? "text-white" : "text-slate-900"}`}>C# & .NET</p>
                    <p className={`text-[9px] font-mono truncate ${isDark ? "text-slate-400" : "text-slate-500"}`}>Windows Dev</p>
                  </div>
                </motion.div>

                {/* SQL & Oracle Databases */}
                <motion.div
                  whileHover={{ scale: 1.04, y: -2 }}
                  className={`flex items-center gap-2.5 p-2 rounded-xl border transition-all cursor-default ${
                    isDark
                      ? "bg-slate-900/60 border-slate-800/80 hover:border-cyan-500/40 text-white"
                      : "bg-slate-50 border-slate-200/80 hover:bg-white hover:border-cyan-400 text-slate-900 shadow-sm"
                  }`}
                >
                  <div className={clsx('w-7', 'h-7', 'rounded-lg', 'bg-cyan-500/10', 'flex', 'items-center', 'justify-center', 'text-cyan-400', 'flex-shrink-0')}>
                    <Database size={15} />
                  </div>
                  <div className={clsx('text-left', 'min-w-0')}>
                    <p className={`text-[11px] font-semibold truncate ${isDark ? "text-white" : "text-slate-900"}`}>SQL & Oracle</p>
                    <p className={`text-[9px] font-mono truncate ${isDark ? "text-slate-400" : "text-slate-500"}`}>RDBMS / SPs</p>
                  </div>
                </motion.div>

                {/* React.js */}
                <motion.div
                  whileHover={{ scale: 1.04, y: -2 }}
                  className={`flex items-center gap-2.5 p-2 rounded-xl border transition-all cursor-default ${
                    isDark
                      ? "bg-slate-900/60 border-slate-800/80 hover:border-sky-500/30 text-white"
                      : "bg-slate-50 border-slate-200/80 hover:bg-white hover:border-sky-400 text-slate-900 shadow-sm"
                  }`}
                >
                  <div className={clsx('w-7', 'h-7', 'rounded-lg', 'bg-sky-500/10', 'flex', 'items-center', 'justify-center', 'text-sky-400', 'flex-shrink-0')}>
                    <FaReact size={15} />
                  </div>
                  <div className={clsx('text-left', 'min-w-0')}>
                    <p className={`text-[11px] font-semibold truncate ${isDark ? "text-white" : "text-slate-900"}`}>React.js</p>
                    <p className={`text-[9px] font-mono truncate ${isDark ? "text-slate-400" : "text-slate-500"}`}>Frontend</p>
                  </div>
                </motion.div>

                {/* Node.js & Express */}
                <motion.div
                  whileHover={{ scale: 1.04, y: -2 }}
                  className={`flex items-center gap-2.5 p-2 rounded-xl border transition-all cursor-default ${
                    isDark
                      ? "bg-slate-900/60 border-slate-800/80 hover:border-emerald-500/30 text-white"
                      : "bg-slate-50 border-slate-200/80 hover:bg-white hover:border-emerald-400 text-slate-900 shadow-sm"
                  }`}
                >
                  <div className={clsx('w-7', 'h-7', 'rounded-lg', 'bg-emerald-500/10', 'flex', 'items-center', 'justify-center', 'text-emerald-400', 'flex-shrink-0')}>
                    <FaNodeJs size={15} />
                  </div>
                  <div className={clsx('text-left', 'min-w-0')}>
                    <p className={`text-[11px] font-semibold truncate ${isDark ? "text-white" : "text-slate-900"}`}>Node & Express</p>
                    <p className={`text-[9px] font-mono truncate ${isDark ? "text-slate-400" : "text-slate-500"}`}>REST APIs</p>
                  </div>
                </motion.div>

                {/* MongoDB */}
                <motion.div
                  whileHover={{ scale: 1.04, y: -2 }}
                  className={`flex items-center gap-2.5 p-2 rounded-xl border transition-all cursor-default ${
                    isDark
                      ? "bg-slate-900/60 border-slate-800/80 hover:border-green-500/30 text-white"
                      : "bg-slate-50 border-slate-200/80 hover:bg-white hover:border-green-400 text-slate-900 shadow-sm"
                  }`}
                >
                  <div className={clsx('w-7', 'h-7', 'rounded-lg', 'bg-green-500/10', 'flex', 'items-center', 'justify-center', 'text-green-400', 'flex-shrink-0')}>
                    <SiMongodb size={15} />
                  </div>
                  <div className={clsx('text-left', 'min-w-0')}>
                    <p className={`text-[11px] font-semibold truncate ${isDark ? "text-white" : "text-slate-900"}`}>MongoDB</p>
                    <p className={`text-[9px] font-mono truncate ${isDark ? "text-slate-400" : "text-slate-500"}`}>NoSQL DB</p>
                  </div>
                </motion.div>

                {/* Python & AI */}
                <motion.div
                  whileHover={{ scale: 1.04, y: -2 }}
                  className={`flex items-center gap-2.5 p-2 rounded-xl border transition-all cursor-default ${
                    isDark
                      ? "bg-slate-900/60 border-slate-800/80 hover:border-yellow-500/30 text-white"
                      : "bg-slate-50 border-slate-200/80 hover:bg-white hover:border-yellow-400 text-slate-900 shadow-sm"
                  }`}
                >
                  <div className={clsx('w-7', 'h-7', 'rounded-lg', 'bg-yellow-500/10', 'flex', 'items-center', 'justify-center', 'text-yellow-400', 'flex-shrink-0')}>
                    <FaPython size={15} />
                  </div>
                  <div className={clsx('text-left', 'min-w-0')}>
                    <p className={`text-[11px] font-semibold truncate ${isDark ? "text-white" : "text-slate-900"}`}>Python & AI</p>
                    <p className={`text-[9px] font-mono truncate ${isDark ? "text-slate-400" : "text-slate-500"}`}>ML Models</p>
                  </div>
                </motion.div>
              </div>

              {/* Bottom Card Footer Status */}
              <div className={`mt-5 p-3 rounded-xl border flex items-center justify-between text-xs ${
                isDark
                  ? "bg-cyan-950/40 border-cyan-500/20"
                  : "bg-slate-50 border-slate-200"
              }`}>
                <div className={clsx('flex', 'items-center', 'gap-2')}>
                  <div className={clsx('w-2', 'h-2', 'rounded-full', 'bg-cyan-400', 'animate-pulse')} />
                  <span className={`font-medium text-[11px] ${
                    isDark ? "text-slate-300" : "text-slate-700"
                  }`}>
                    Software Developer @ NavaNala
                  </span>
                </div>
                <span className={clsx('text-cyan-500', 'font-mono', 'text-[10px]', 'font-semibold')}>C# & .NET</span>
              </div>

            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
