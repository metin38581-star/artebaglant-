"use client";

import { motion } from "framer-motion";

const orbs = [
  { color: "rgba(245, 158, 11, 0.35)", size: 320, x: "15%", y: "20%", delay: 0 },
  { color: "rgba(99, 102, 241, 0.2)", size: 260, x: "70%", y: "30%", delay: 1.2 },
  { color: "rgba(100, 116, 139, 0.25)", size: 200, x: "50%", y: "65%", delay: 0.6 },
];

const rings = [
  { size: 420, duration: 28, rotateX: 65, rotateY: 0 },
  { size: 340, duration: 22, rotateX: 45, rotateY: 35 },
  { size: 260, duration: 18, rotateX: 20, rotateY: 55 },
];

export default function HeroBackground() {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full blur-3xl"
          style={{
            width: orb.size,
            height: orb.size,
            left: orb.x,
            top: orb.y,
            background: orb.color,
          }}
          animate={{
            x: [0, 30, -20, 0],
            y: [0, -25, 15, 0],
            scale: [1, 1.08, 0.95, 1],
          }}
          transition={{
            duration: 10 + i * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: orb.delay,
          }}
        />
      ))}

      <div className="absolute inset-0 flex items-center justify-center perspective-1000">
        {rings.map((ring, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full border border-dashed"
            style={{
              width: ring.size,
              height: ring.size,
              borderColor:
                i === 0
                  ? "rgba(245, 158, 11, 0.35)"
                  : i === 1
                    ? "rgba(255, 255, 255, 0.08)"
                    : "rgba(99, 102, 241, 0.2)",
              transform: `rotateX(${ring.rotateX}deg) rotateY(${ring.rotateY}deg)`,
            }}
            animate={{ rotateZ: 360 }}
            transition={{
              duration: ring.duration,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}

        <motion.div
          className="absolute h-24 w-24 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-amber-500/20 to-transparent shadow-lg shadow-amber-500/10"
          style={{ transform: "rotateX(45deg) rotateY(45deg)" }}
          animate={{
            rotateY: [45, 405],
            y: [0, -12, 0],
          }}
          transition={{
            rotateY: { duration: 12, repeat: Infinity, ease: "linear" },
            y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
          }}
        />

        <motion.div
          className="absolute h-16 w-16 rounded-full border-2 border-slate-500/40 bg-slate-500/10"
          style={{ transform: "translateX(120px) translateY(-40px) rotateX(60deg)" }}
          animate={{
            rotateZ: [0, 360],
            y: [0, 16, 0],
          }}
          transition={{
            rotateZ: { duration: 8, repeat: Infinity, ease: "linear" },
            y: { duration: 3.5, repeat: Infinity, ease: "easeInOut" },
          }}
        />

        <motion.div
          className="absolute h-3 w-20 rounded-full bg-gradient-to-r from-slate-600 to-slate-400 shadow-md"
          style={{ transform: "translateX(-130px) translateY(30px) rotateX(70deg) rotateZ(30deg)" }}
          animate={{
            rotateZ: [30, 390],
            y: [0, -10, 0],
          }}
          transition={{
            rotateZ: { duration: 10, repeat: Infinity, ease: "linear" },
            y: { duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 },
          }}
        />
      </div>

      <div className="absolute inset-0">
        {Array.from({ length: 24 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-1 w-1 rounded-full bg-amber-400/40"
            style={{
              left: `${(i * 17 + 5) % 95}%`,
              top: `${(i * 23 + 10) % 90}%`,
            }}
            animate={{
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 2 + (i % 4),
              repeat: Infinity,
              delay: i * 0.15,
            }}
          />
        ))}
      </div>
    </div>
  );
}
