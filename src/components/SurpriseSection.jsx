import { motion } from "framer-motion";

export default function SurpriseSection({ onFinish }) {
  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 2 }}
    >
      <h2 className="text-4xl font-bold mb-6">
        🎂 I'm always Yours 💕
      </h2>

      <p className="max-w-2xl text-lg mb-8">
        You can always trust me, I’ll be there for you.
        No matter what happens, I won’t leave your side.
        You mean everything to me.
        I love you always 💖
      </p>

      <button
        onClick={onFinish}
        className="mt-6 px-6 py-3 bg-purple-600 rounded-2xl shadow-lg hover:bg-purple-700 transition"
      >
        Go On ,My Dear 🎁
      </button>
    </motion.div>
  );
}
