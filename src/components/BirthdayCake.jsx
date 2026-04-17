import { motion } from "framer-motion";

export default function BirthdayCake({ onFinish }) {
  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 2 }}
    >
      {/* 🎂 Cake Base */}
      <div className="flex flex-col items-center">
        <motion.div
          className="w-40 h-24 bg-pink-300 rounded-t-xl relative shadow-2xl"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {/* 🕯️ Candles */}
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-12 bg-yellow-200 rounded"
              style={{ top: "-50px", left: `${25 + i * 20}px` }}
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              {/* 🔥 Flame */}
              <motion.div
                className="w-4 h-4 bg-yellow-400 rounded-full absolute -top-3 left-0 shadow-lg"
                animate={{ scale: [1, 1.2, 1], opacity: [1, 0.6, 1] }}
                transition={{ duration: 0.8, repeat: Infinity }}
              />
            </motion.div>
          ))}
        </motion.div>
        <p className="mt-6 text-2xl font-bold drop-shadow-lg">🎂 Happy Birthday 🎂</p>
      </div>

      {/* ❤️ Text */}
      <motion.h2
        className="text-4xl font-extrabold mb-6 mt-10 drop-shadow-2xl"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5 }}
      >
        Happy Birthday, my love ❤️
        You are my happiness, my peace, and my everything.
        Every moment with you feels like a beautiful dream.
        I’m so lucky to have you in my life.
        I promise to love you more and more every day 💖 💕
      </motion.h2>

      <motion.button
        onClick={onFinish}
        className="mt-6 px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl shadow-xl hover:shadow-2xl transition text-lg"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        Go On , My Dear 🎆
      </motion.button>
    </motion.div>
  );
}
