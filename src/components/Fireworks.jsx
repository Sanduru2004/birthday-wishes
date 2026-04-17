// import { useEffect, useRef } from "react";

// export default function Fireworks({ onFinish }) {
//   const canvasRef = useRef(null);

//   useEffect(() => {
//     const canvas = canvasRef.current;
//     const ctx = canvas.getContext("2d");
//     let particles = [];
//     let animationFrame;

//     function createFirework() {
//       const x = Math.random() * canvas.width;
//       const y = Math.random() * (canvas.height / 2);
//       const color = `hsl(${Math.random() * 360}, 100%, 60%)`;

//       for (let i = 0; i < 80; i++) {
//         particles.push({
//           x,
//           y,
//           angle: Math.random() * 2 * Math.PI,
//           speed: Math.random() * 5 + 2,
//           life: 100,
//           color,
//         });
//       }
//     }

//     function draw() {
//       ctx.fillStyle = "rgba(0,0,0,0.2)";
//       ctx.fillRect(0, 0, canvas.width, canvas.height);

//       particles.forEach((p, i) => {
//         p.x += Math.cos(p.angle) * p.speed;
//         p.y += Math.sin(p.angle) * p.speed;
//         p.life--;

//         ctx.fillStyle = p.color;
//         ctx.fillRect(p.x, p.y, 2, 2);

//         if (p.life <= 0) particles.splice(i, 1);
//       });

//       animationFrame = requestAnimationFrame(draw);
//     }

//     const interval = setInterval(createFirework, 800);
//     draw();

//     return () => {
//       clearInterval(interval);
//       cancelAnimationFrame(animationFrame);
//     };
//   }, []);

//   return (
//     <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 text-white z-20">
//       <canvas ref={canvasRef} width={window.innerWidth} height={window.innerHeight} />
//       <button
//         onClick={onFinish}
//         className="absolute bottom-10 px-6 py-3 bg-gradient-to-r from-yellow-500 to-red-500 rounded-2xl shadow-xl text-lg hover:scale-110 transition"
//       >
//         Final Surprise 💖
//       </button>
//     </div>
//   );
// }

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export default function Fireworks({ onFinish }) {
  const canvasRef = useRef(null);
  const [showInitials, setShowInitials] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let particles = [];
    let animationFrame;

    function createFirework() {
      const x = Math.random() * canvas.width;
      const y = Math.random() * (canvas.height / 2);
      const color = `hsl(${Math.random() * 360}, 100%, 60%)`;

      for (let i = 0; i < 80; i++) {
        particles.push({
          x,
          y,
          angle: Math.random() * 2 * Math.PI,
          speed: Math.random() * 5 + 2,
          life: 100,
          color,
        });
      }
    }

    function draw() {
      ctx.fillStyle = "rgba(0,0,0,0.2)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, i) => {
        p.x += Math.cos(p.angle) * p.speed;
        p.y += Math.sin(p.angle) * p.speed;
        p.life--;

        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, 2, 2);

        if (p.life <= 0) particles.splice(i, 1);
      });

      animationFrame = requestAnimationFrame(draw);
    }

    const interval = setInterval(createFirework, 800);
    draw();

    // Automatically show initials after 5 seconds
    const initialsTimeout = setTimeout(() => {
      setShowInitials(true);
    }, 5000);

    return () => {
      clearInterval(interval);
      clearTimeout(initialsTimeout);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 text-white z-20">
      {!showInitials && <canvas ref={canvasRef} width={window.innerWidth} height={window.innerHeight} />}

      {showInitials && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 120 }}
          className="text-6xl md:text-8xl font-extrabold text-pink-400 drop-shadow-lg"
        >
          Sanduru 💖 Menaka
        </motion.div>
      )}

      {showInitials && (
        <button
          onClick={onFinish}
          className="mt-12 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl shadow-xl text-lg hover:scale-110 transition"
        >
          Final Surprise 💖
        </button>
      )}
    </div>
  );
}
