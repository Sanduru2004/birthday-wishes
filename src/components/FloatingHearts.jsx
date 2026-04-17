import { motion } from "framer-motion";

export default function FloatingHearts() {
  const hearts = Array.from({ length: 20 });

  return (
    <div className="absolute inset-0 overflow-hidden">
      {hearts.map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-pink-200 text-3xl"
          style={{ left: `${Math.random() * 100}%`, bottom: "-40px" }}
          animate={{ y: ["0%", "-120vh"], opacity: [1, 0] }}
          transition={{ duration: Math.random() * 5 + 5, repeat: Infinity }}
        >
          ❤️
        </motion.div>
      ))}
    </div>
  );
}
