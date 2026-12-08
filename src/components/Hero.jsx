import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  FileText,
  Gamepad2,
  Lightbulb,
  BookOpen,
  Terminal,
  Box,
  Camera,
  Play,
  Pause,
} from "lucide-react";
import { PROFILE } from "../data/portfolioData";
import { useTheme } from "../context/ThemeContext";
import ThreeHeroScene from "./ThreeHeroScene";
import SkillsNotebookModal from "./modals/SkillsNotebookModal";
import CodeMonitorModal from "./modals/CodeMonitorModal";
import BreakoutGameModal from "./modals/BreakoutGameModal";
import ResumeModal from "./modals/ResumeModal";

function useIstClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setTime(`${formatted} IST`);
      } catch {
        setTime("IST");
      }
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export default function Hero() {
  const { isDark } = useTheme();
  const istTime = useIstClock();
  const [lampOn, setLampOn] = useState(true);
  const [cameraPreset, setCameraPreset] = useState("studio");
  const [isAnimating, setIsAnimating] = useState(true);
  const [openModal, setOpenModal] = useState(null); // 'skills' | 'code' | 'game' | 'resume'

  return (
    <section
      id="home"
      className={`relative min-h-screen flex items-center pt-24 pb-16 px-5 sm:px-8 lg:px-14 overflow-hidden transition-colors duration-500 ${
        isDark ? "bg-transparent text-zinc-100" : "bg-transparent text-zinc-900"
      }`}
    >
      {/* Ambient 3D Studio Glow */}
      {lampOn && (
        <div
          className={`pointer-events-none absolute right-[6%] top-[15%] w-[540px] h-[540px] rounded-full blur-[160px] transition-opacity duration-700 ${
            isDark ? "bg-amber-500/15 opacity-100" : "bg-amber-400/20 opacity-80"
          }`}
        />
      )}

      <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* LEFT COLUMN: EDITORIAL INTRO */}
        <div className="lg:col-span-6 flex flex-col items-start text-left">
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className={`inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border text-xs font-mono mb-7 ${
              isDark
                ? "bg-zinc-900/80 border-zinc-800 text-zinc-300"
                : "bg-white border-zinc-200 text-zinc-700 shadow-sm"
            }`}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>
              {PROFILE.availability} · {istTime}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="font-serif-editorial text-5xl sm:text-6xl md:text-7xl tracking-tight leading-[1.02] mb-5"
          >
            Hi, I&apos;m{" "}
            <span className="italic text-amber-400">{PROFILE.shortName}.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className={`text-lg sm:text-xl font-medium leading-snug mb-4 max-w-xl ${
              isDark ? "text-zinc-200" : "text-zinc-800"
            }`}
          >
            {PROFILE.tagline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className={`text-sm sm:text-base leading-relaxed mb-8 max-w-xl ${
              isDark ? "text-zinc-400" : "text-zinc-600"
            }`}
          >
            {PROFILE.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.32 }}
            className="flex flex-wrap items-center gap-3.5 mb-9"
          >
            <motion.a
              href="#work"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className={`px-6 py-3 rounded-full text-sm font-semibold inline-flex items-center gap-2 transition shadow-lg ${
                isDark
                  ? "bg-zinc-100 text-zinc-950 hover:bg-white"
                  : "bg-zinc-900 text-white hover:bg-zinc-800"
              }`}
            >
              See my work <ArrowRight size={15} />
            </motion.a>

            <motion.button
              type="button"
              onClick={() => setOpenModal("resume")}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className={`px-6 py-3 rounded-full text-sm font-medium border inline-flex items-center gap-2 cursor-pointer transition ${
                isDark
                  ? "bg-zinc-900/90 border-zinc-700/80 text-zinc-200 hover:border-amber-400/50 hover:text-amber-300"
                  : "bg-white border-zinc-300 text-zinc-800 hover:border-zinc-400 shadow-sm"
              }`}
            >
              <FileText size={15} /> Open my résumé
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center gap-2"
          >
            {PROFILE.coreStack.map((tech) => (
              <span
                key={tech}
                className={`px-3 py-1 rounded-full text-xs font-mono border ${
                  isDark
                    ? "bg-zinc-900/60 border-zinc-800 text-zinc-400"
                    : "bg-white border-zinc-200 text-zinc-600"
                }`}
              >
                {tech}
              </span>
            ))}
          </motion.div>
        </div>

        {/* RIGHT COLUMN: REAL-TIME 3D WEBGL STAGE + INTERACTIVE HUD DOCK */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="lg:col-span-6 relative"
        >
          <div
            className={`relative rounded-3xl border overflow-hidden transition-all duration-500 ${
              isDark
                ? "bg-gradient-to-b from-[#11131a]/90 via-[#0c0e14]/95 to-[#090a0d] border-zinc-800/90 shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
                : "bg-gradient-to-b from-[#f4f1ea] via-[#ebe5d9] to-[#e2d9c8] border-stone-300 shadow-xl"
            }`}
          >
            {/* Top 3D HUD Header */}
            <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
              <span
                className={`px-3 py-1 rounded-full text-[11px] font-mono backdrop-blur-md border flex items-center gap-1.5 ${
                  isDark
                    ? "bg-black/45 border-zinc-700/70 text-amber-300"
                    : "bg-white/75 border-stone-300 text-amber-800"
                }`}
              >
                <Box size={12} /> Blender GLB · Three.js Bloom
              </span>

              <div className="pointer-events-auto flex items-center gap-1.5">
                <div
                  className={`flex items-center rounded-full p-0.5 border backdrop-blur-md ${
                    isDark
                      ? "bg-black/50 border-zinc-700/70"
                      : "bg-white/75 border-stone-300"
                  }`}
                >
                  <Camera size={11} className="mx-1.5 opacity-60" />
                  {[
                    { id: "studio", label: "Studio" },
                    { id: "desk", label: "Desk" },
                    { id: "core", label: "Core" },
                  ].map((cam) => (
                    <button
                      key={cam.id}
                      type="button"
                      onClick={() => setCameraPreset(cam.id)}
                      className={`px-2 py-0.5 rounded-full text-[10px] font-mono cursor-pointer transition ${
                        cameraPreset === cam.id
                          ? "bg-amber-400 text-zinc-950 font-semibold"
                          : isDark
                            ? "text-zinc-300 hover:text-white"
                            : "text-zinc-700 hover:text-black"
                      }`}
                    >
                      {cam.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setIsAnimating((v) => !v)}
                  title={isAnimating ? "Pause 3D animation" : "Play 3D animation"}
                  className={`p-1.5 rounded-full backdrop-blur-md border cursor-pointer transition ${
                    isDark
                      ? "bg-black/50 border-zinc-700/70 text-zinc-200 hover:border-amber-400/50"
                      : "bg-white/75 border-stone-300 text-zinc-800"
                  }`}
                >
                  {isAnimating ? <Pause size={12} /> : <Play size={12} />}
                </button>

                <button
                  type="button"
                  onClick={() => setLampOn((v) => !v)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-mono backdrop-blur-md border flex items-center gap-1 cursor-pointer transition ${
                    lampOn
                      ? "bg-amber-400/20 border-amber-400/50 text-amber-300"
                      : "bg-zinc-900/70 border-zinc-700 text-zinc-400"
                  }`}
                >
                  <Lightbulb size={12} /> {lampOn ? "Lamp On" : "Lamp Off"}
                </button>
              </div>
            </div>

            {/* Real-Time Three.js 3D Canvas */}
            <ThreeHeroScene
              isDark={isDark}
              lampOn={lampOn}
              cameraPreset={cameraPreset}
              isAnimating={isAnimating}
            />

            {/* Bottom Interactive 3D Studio Dock */}
            <div
              className={`relative z-20 p-3.5 sm:p-4 border-t backdrop-blur-xl grid grid-cols-2 sm:grid-cols-4 gap-2.5 ${
                isDark
                  ? "bg-zinc-950/75 border-zinc-800/80"
                  : "bg-white/75 border-stone-300"
              }`}
            >
              <motion.button
                type="button"
                onClick={() => setOpenModal("code")}
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className={`p-2.5 rounded-xl border text-left cursor-pointer transition ${
                  isDark
                    ? "bg-zinc-900/90 border-zinc-800 hover:border-sky-400/50"
                    : "bg-white border-stone-200 hover:border-sky-500"
                }`}
              >
                <Terminal size={14} className="text-sky-400 mb-1" />
                <p className="text-xs font-semibold">karthik.js</p>
                <p className="text-[10px] font-mono opacity-60">Inspect &amp; run</p>
              </motion.button>

              <motion.button
                type="button"
                onClick={() => setOpenModal("skills")}
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="p-2.5 rounded-xl border border-amber-400/30 bg-gradient-to-br from-[#5c1624] to-[#360912] text-amber-100 text-left cursor-pointer transition"
              >
                <BookOpen size={14} className="text-amber-300 mb-1" />
                <p className="text-xs font-semibold">3D Skills</p>
                <p className="text-[10px] font-mono text-amber-200/75">Flip notebook</p>
              </motion.button>

              <motion.button
                type="button"
                onClick={() => setOpenModal("game")}
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className={`p-2.5 rounded-xl border text-left cursor-pointer transition ${
                  isDark
                    ? "bg-zinc-900/90 border-zinc-800 hover:border-amber-400/50"
                    : "bg-white border-stone-200 hover:border-amber-500"
                }`}
              >
                <Gamepad2 size={14} className="text-amber-400 mb-1" />
                <p className="text-xs font-semibold">Breakout</p>
                <p className="text-[10px] font-mono opacity-60">Play arcade</p>
              </motion.button>

              <motion.button
                type="button"
                onClick={() => setOpenModal("resume")}
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="p-2.5 rounded-xl border border-stone-300 bg-[#faf6ee] text-zinc-900 text-left cursor-pointer transition"
              >
                <FileText size={14} className="text-stone-700 mb-1" />
                <p className="text-xs font-semibold">Résumé</p>
                <p className="text-[10px] font-mono text-stone-500">View PDF</p>
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Interactive Desk Modals */}
      <SkillsNotebookModal
        isOpen={openModal === "skills"}
        onClose={() => setOpenModal(null)}
      />
      <CodeMonitorModal
        isOpen={openModal === "code"}
        onClose={() => setOpenModal(null)}
      />
      <BreakoutGameModal
        isOpen={openModal === "game"}
        onClose={() => setOpenModal(null)}
      />
      <ResumeModal
        isOpen={openModal === "resume"}
        onClose={() => setOpenModal(null)}
      />
    </section>
  );
}
