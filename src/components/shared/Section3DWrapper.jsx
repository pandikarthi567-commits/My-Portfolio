import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const checkpoints = [0, 0.23, 0.77, 1];

export default function Section3DWrapper({ children, className = "" }) {
  const frame = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start end", "end start"] });
  const opacity = useTransform(scrollYProgress, checkpoints, [0.48, 1, 1, 0.48]);
  const y = useTransform(scrollYProgress, checkpoints, [20, 0, 0, -16]);
  const rotateX = useTransform(scrollYProgress, checkpoints, [9, 0, 0, -7]);
  const scale = useTransform(scrollYProgress, checkpoints, [0.975, 1, 1, 0.985]);

  return (
    <div ref={frame} className={`scroll-frame ${className}`.trim()}>
      <motion.div className="scroll-depth" style={reduceMotion ? undefined : { opacity, y, rotateX, scale }}>
        {children}
      </motion.div>
    </div>
  );
}
