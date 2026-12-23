import { motion, useReducedMotion, useSpring } from "framer-motion";

// Adapted from React Bits Tilted Card: https://reactbits.dev/components/tilted-card
const spring = { damping: 30, stiffness: 100, mass: 2 };

export default function ProjectTilt({ children }) {
  const reduceMotion = useReducedMotion();
  const rotateX = useSpring(0, spring);
  const rotateY = useSpring(0, spring);

  function tilt(event) {
    if (reduceMotion || event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    rotateX.set((0.5 - (event.clientY - bounds.top) / bounds.height) * 12);
    rotateY.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 12);
  }

  function reset() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <div className="[perspective:900px]" onPointerMove={tilt} onPointerLeave={reset}>
      <motion.div style={reduceMotion ? undefined : { rotateX, rotateY }}>
        {children}
      </motion.div>
    </div>
  );
}
