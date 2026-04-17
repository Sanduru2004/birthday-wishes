// import { useState, useEffect, useRef } from "react";
// import { motion } from "framer-motion";
// import FloatingHearts from "./components/FloatingHearts";
// import SurpriseSection from "./components/SurpriseSection";
// import FinalSurprise from "./components/FinalSurprise";

// export default function App() {
//   const [showSurprise, setShowSurprise] = useState(false);
//   const [showFinal, setShowFinal] = useState(false);
//   const audioRef = useRef(null);

//   useEffect(() => {
//     if (audioRef.current) {
//       audioRef.current.play().catch(() => {
//         console.log("Autoplay blocked, will play on user interaction.");
//       });
//     }
//   }, []);

//   return (
//     <div className="relative w-full h-screen bg-gradient-to-r from-pink-500 via-red-500 to-purple-600 flex flex-col items-center justify-center overflow-hidden text-white">
//       {/* 🎶 Background Music */}
//       <audio ref={audioRef} src="/music.mp3" autoPlay loop hidden />

//       <FloatingHearts />

//       {/* Initial Screen */}
//       {!showSurprise && !showFinal && (
//         <div className="text-center z-10">
//           <motion.h1
//             className="text-5xl font-bold drop-shadow-lg"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ duration: 2 }}
//           >
//             Happy Birthday My Love ❤️
//           </motion.h1>

//           <button
//             onClick={() => setShowSurprise(true)}
//             className="mt-10 px-6 py-3 bg-pink-600 rounded-2xl shadow-lg animate-heartbeat hover:bg-pink-700 transition"
//           >
//             Click for a Surprise 🎁
//           </button>
//         </div>
//       )}

//       {/* Surprise Cake + Message */}
//       {showSurprise && !showFinal && (
//         <SurpriseSection onFinish={() => setShowFinal(true)} />
//       )}

//       {/* Final Confetti Explosion */}
//       {showFinal && <FinalSurprise />}
//     </div>
//   );
// }

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import FloatingHearts from "./components/FloatingHearts";
import SurpriseSection from "./components/SurpriseSection";
import FinalSurprise from "./components/FinalSurprise";
import Fireworks from "./components/Fireworks";
import BirthdayCake from "./components/BirthdayCake";
import mp3 from "./assets/mp3/happy-birthday.mp3";

export default function App() {
  const [step, setStep] = useState("start"); // start → cake → surprise → fireworks → final
  const audioRef = useRef(null);

  // useEffect(() => {
  //   if (audioRef.current) {
  //     audioRef.current.play().catch(() => {
  //       console.log("Autoplay blocked, will play on user interaction.");
  //     });
  //   }
  // }, []);

    // Function to start audio safely after user interaction
  const startAudio = () => {
    if (audioRef.current && audioRef.current.paused) {
      audioRef.current.play().catch(() => {
        console.log("Audio play blocked.");
      });
    }
  };

  const handleNextStep = (nextStep) => {
    startAudio();        // Play audio if not already playing
    setStep(nextStep);   // Move to next section
  };

  return (
    <div className="relative w-full h-screen bg-gradient-to-br from-pink-600 via-red-500 to-purple-700 flex flex-col items-center justify-center overflow-hidden text-white">
      {/* 🎶 Background Music */}
      <audio ref={audioRef} src={mp3} autoPlay loop hidden />

      {/* ❤️ Floating Hearts Background */}
      <FloatingHearts />

      {/* Start Screen */}
      {step === "start" && (
  <div className="text-center z-10 flex flex-col items-center justify-center relative h-full w-full">
    {/* ✨ Glow aura */}
    <motion.div
      className="absolute w-[500px] h-[500px] bg-pink-400 rounded-full blur-3xl opacity-30"
      animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
      transition={{ duration: 6, repeat: Infinity }}
    />

    {/* 🌹 Floating romantic emojis */}
    <motion.div
      className="absolute top-20 left-10 text-5xl"
      animate={{ y: [0, -30, 0], rotate: [0, 15, -15, 0] }}
      transition={{ duration: 6, repeat: Infinity }}
    >
      🌹
    </motion.div>
    <motion.div
      className="absolute top-32 right-20 text-5xl"
      animate={{ y: [0, -20, 0], scale: [1, 1.2, 1] }}
      transition={{ duration: 5, repeat: Infinity }}
    >
      💕
    </motion.div>
    <motion.div
      className="absolute bottom-32 left-16 text-5xl"
      animate={{ y: [0, 25, 0], rotate: [0, -10, 10, 0] }}
      transition={{ duration: 7, repeat: Infinity }}
    >
      🎶
    </motion.div>

    {/* 🎉 Main Heading */}
    <motion.h1
  className="text-6xl md:text-7xl font-extrabold drop-shadow-2xl text-white-900"
  initial={{ opacity: 0, y: -80, scale: 0.8 }}
  animate={{ opacity: 1, y: 0, scale: 1 }}
  transition={{ duration: 1.8, ease: "easeOut" }}
>
  🎉 Happy Birthday My Dear ❤️
</motion.h1>
<motion.div
  className="mt-6 text-lg md:text-2xl font-medium text-pink-80 space-y-3"
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ delay: 1.5, duration: 1.5 }}
>
  <p>
    I’m really sorry… I never meant to make you cry. It's hurts me knowing that my words have been hurting you leterly... 🌸
  </p>
  <p>
     That was never my intention. From now on, I’ll be more careful and won’t repeat the same mistakes...💖
  </p>
  <p>
     Please forgive my mistakes, i can't live without my dear...❤️
  </p>
</motion.div>

          <motion.button
            onClick={() => handleNextStep("cake")}
            className="mt-12 px-8 py-4 bg-gradient-to-r from-pink-500 to-red-500 rounded-2xl shadow-2xl animate-heartbeat text-xl"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            Accept My Apology🎁
          </motion.button>
        </div>
      )}

      {/* 🎂 Birthday Cake Section */}
      {step === "cake" && <BirthdayCake onFinish={() => handleNextStep("surprise")} />}

      {/* 🎂 Surprise Section (Cake) */}
      {step === "surprise" && <SurpriseSection onFinish={() => handleNextStep("fireworks")} />}

      {/* 🎆 Fireworks Section */}
      {step === "fireworks" && <Fireworks onFinish={() => handleNextStep("final")} />}

      {/* 💖 Final Surprise */}
      {step === "final" && <FinalSurprise />}
    </div>
  );
}
