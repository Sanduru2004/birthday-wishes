import { motion } from "framer-motion";
import Confetti from "react-confetti";

export default function FinalSurprise() {
  const myName = "Sanduru"; // Replace with your name
  const loveName = "Menaka"; // Replace with your love's name

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 text-center text-white px-4">
      <Confetti />

      {/* Main heading */}
      <motion.h1
        className="text-6xl md:text-7xl font-extrabold mb-6 drop-shadow-lg"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 120 }}
      >
       You're always mine ❤️
      </motion.h1>

      {/* Animated Names */}
      <div className="flex flex-col md:flex-row gap-4 text-3xl md:text-4xl font-semibold mt-4">
        <motion.span
          className="text-pink-400"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          {myName}
        </motion.span>
        <motion.span
          className="text-red-400"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
        >
          &  {loveName}❤️
        </motion.span>
      </div>

      {/* Subtitle */}
      <motion.p
        className="text-lg opacity-80 mt-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 1.5 }}
      >
        You are my everything 🌹
      </motion.p>
    </div>
  );
}
