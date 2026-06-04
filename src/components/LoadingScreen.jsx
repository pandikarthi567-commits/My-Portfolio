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
  );
}

export default LoadingScreen;
