import { motion } from "framer-motion";

export default function Section3DWrapper({ children, className = "" }) {
  return (
    <div className="perspective-1200">
      <motion.div
        initial={{ opacity: 0, y: 48, rotateX: 8, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformStyle: "preserve-3d" }}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  );
}
