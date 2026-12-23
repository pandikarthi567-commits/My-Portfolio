import React, { useEffect, useState } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";
import { useTheme } from "../../context/ThemeContext";

function CustomCursor() {
  const { isDark } = useTheme();
  const [isPointer, setIsPointer] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isText, setIsText] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  // Mouse position values
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth spring physics for outer ring follower
  const springConfig = { damping: 25, stiffness: 350, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Disable on touch screens
    if (window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window) {
      setIsTouchDevice(true);
      return;
    }

    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      // Detect hover target
      const target = e.target;
      if (!target) return;

      const isInteractive =
        target.closest("button") ||
        target.closest("a") ||
        target.closest("[role='button']") ||
        target.closest(".cursor-pointer") ||
        target.closest(".group\\/item") ||
        target.tagName === "BUTTON" ||
        target.tagName === "A";

      const isInput =
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable;

      setIsPointer(!!isInteractive);
      setIsText(!!isInput);
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [mouseX, mouseY, isVisible]);

  if (isTouchDevice || !isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden select-none">
      {/* Outer Follower Ring */}
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: isClicking ? 0.75 : isPointer ? 1.6 : isText ? 0.9 : 1,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ duration: 0.18, ease: "easeOut" }}
        className={`fixed top-0 left-0 rounded-full pointer-events-none transition-colors duration-300 flex items-center justify-center ${
          isText
            ? "w-8 h-8 border border-cyan-400/80 bg-cyan-500/10"
            : isPointer
            ? isDark
              ? "w-11 h-11 border-2 border-cyan-400 bg-cyan-400/15 shadow-[0_0_20px_rgba(6,182,212,0.6)]"
              : "w-11 h-11 border-2 border-cyan-600 bg-cyan-500/20 shadow-[0_0_20px_rgba(6,182,212,0.35)]"
            : isDark
            ? "w-9 h-9 border border-cyan-400/60 bg-transparent shadow-[0_0_10px_rgba(6,182,212,0.25)]"
            : "w-9 h-9 border border-cyan-600/70 bg-transparent shadow-[0_0_10px_rgba(6,182,212,0.15)]"
        }`}
      >
        {/* Glow halo inside the ring on pointer hover */}
        {isPointer && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-full h-full rounded-full bg-gradient-to-r from-cyan-400/20 via-sky-400/15 to-indigo-500/20 animate-pulse"
          />
        )}
      </motion.div>

      {/* Central Cursor Dot */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: isClicking ? 0.6 : isPointer ? 0.5 : isText ? 0 : 1,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ duration: 0.1, ease: "linear" }}
        className={`fixed top-0 left-0 w-2.5 h-2.5 rounded-full pointer-events-none shadow-md ${
          isDark
            ? "bg-gradient-to-tr from-cyan-400 to-indigo-400 shadow-[0_0_8px_#22d3ee]"
            : "bg-gradient-to-tr from-cyan-600 to-indigo-600 shadow-[0_0_6px_#0284c7]"
        }`}
      />
    </div>
  );
}

export default CustomCursor;
