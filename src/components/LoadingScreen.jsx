<<<<<<< HEAD
import { motion } from "framer-motion";
import Photo from "../assets/photo.jpeg";

function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-slate-950 flex items-center justify-center z-50 overflow-hidden">
      <div className="relative flex flex-col items-center justify-center text-center w-full h-full">

        {/* Name - Top to Center */}
        <motion.h1
          initial={{ y: -400, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            duration: 1.2,
            ease: "easeOut",
          }}
          className="text-5xl md:text-7xl font-bold text-white mb-8"
        >
          KARTHIK P
        </motion.h1>

        {/* Profile Image - Left to Center */}
        <motion.img
          src={Photo}
          alt="Karthik P"
          initial={{
            x: -600,
            opacity: 0,
            scale: 0.5,
          }}
          animate={{
            x: 0,
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: 1.5,
            delay: 0.3,
            ease: "easeOut",
          }}
          className="w-40 h-40 md:w-56 md:h-56 rounded-full object-cover border-4 border-blue-500 shadow-[0_0_40px_rgba(59,130,246,0.5)]"
        />

        {/* Developer Details - Right to Center */}
        <motion.div
          initial={{
            x: 600,
            opacity: 0,
          }}
          animate={{
            x: 0,
            opacity: 1,
          }}
          transition={{
            duration: 1.5,
            delay: 0.8,
            ease: "easeOut",
          }}
          className="mt-8"
        >
          <h2 className="text-2xl md:text-4xl font-semibold text-blue-400">
            Full Stack Developer
          </h2>

          <h3 className="text-xl md:text-2xl text-gray-300 mt-2">
            Software Developer
          </h3>
        </motion.div>

        {/* Divider */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "300px" }}
          transition={{
            duration: 1,
            delay: 1.5,
          }}
          className="h-0.5 bg-blue-500 my-8"
        />

        {/* Bottom Text - Bottom to Center */}
        <motion.div
          initial={{
            y: 300,
            opacity: 0,
          }}
          animate={{
            y: 0,
            opacity: 1,
          }}
          transition={{
            duration: 1.2,
            delay: 1.8,
            ease: "easeOut",
          }}
        >
          <p className="text-lg md:text-2xl text-gray-300 font-medium">
            Building Modern Web Applications
          </p>

          <p className="text-lg md:text-2xl text-blue-400 font-medium mt-2">
            & Software Applications
          </p>
        </motion.div>

      </div>
    </div>
=======
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Sparkles, Code2 } from "lucide-react";

function LoadingScreen() {
  const [progress, setProgress] = useState(10);
  const [statusText, setStatusText] = useState("Initializing workspace...");

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setProgress(45);
      setStatusText("Loading developer modules & projects...");
    }, 400);

    const timer2 = setTimeout(() => {
      setProgress(85);
      setStatusText("Optimizing user interface...");
    }, 900);

    const timer3 = setTimeout(() => {
      setProgress(100);
      setStatusText("Ready");
    }, 1300);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#030712] overflow-hidden select-none"
    >
      {/* Ambient background glows */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-cyan-500/10 blur-[140px] pointer-events-none -top-20 -left-20" />
      <div className="absolute w-[500px] h-[500px] rounded-full bg-indigo-600/10 blur-[140px] pointer-events-none -bottom-20 -right-20" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center px-6 max-w-md w-full">
        {/* Monogram Badge */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative mb-8"
        >
          {/* Animated Glow Halo */}
          <div className="absolute -inset-2 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-600 opacity-60 blur-xl animate-pulse" />

          {/* Logo Frame */}
          <div className="relative flex items-center justify-center w-20 h-20 rounded-2xl bg-slate-900/90 border border-cyan-400/30 backdrop-blur-xl shadow-2xl">
            <span className="text-3xl font-extrabold tracking-wider bg-gradient-to-br from-cyan-400 via-sky-300 to-indigo-400 bg-clip-text text-transparent">
              KP
            </span>
          </div>

          <div className="absolute -bottom-1 -right-1 flex items-center justify-center w-6 h-6 rounded-full bg-cyan-500 text-slate-950 shadow-md">
            <Sparkles size={12} />
          </div>
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ y: 15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-center mb-6"
        >
          <h2 className="text-xl font-bold tracking-tight text-white flex items-center justify-center gap-2">
            KARTHIK P
            <span className="inline-block w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          </h2>
          <p className="text-xs uppercase tracking-widest text-cyan-400/80 font-mono mt-1">
            Full Stack Developer & AI Engineer
          </p>
        </motion.div>

        {/* Progress Bar Container */}
        <div className="w-full bg-slate-900/80 rounded-full h-2 p-0.5 border border-slate-800 backdrop-blur-md overflow-hidden mb-3">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 shadow-[0_0_12px_rgba(34,211,238,0.5)]"
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        </div>

        {/* Progress Info */}
        <div className="w-full flex items-center justify-between text-xs text-slate-400 font-mono">
          <span className="flex items-center gap-1.5 text-slate-300">
            <Code2 size={13} className="text-cyan-400" />
            {statusText}
          </span>
          <span className="font-semibold text-cyan-400">{progress}%</span>
        </div>
      </div>
    </motion.div>
>>>>>>> a0deadb (feat: initialize project structure with core components, theme context, and asset files)
  );
}

export default LoadingScreen;
