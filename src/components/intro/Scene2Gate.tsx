import { motion } from "framer-motion";
import { useState } from "react";
import { Starfield } from "../celestial/Starfield";

export function Scene2Gate({ onNext }: { onNext: () => void }) {
  const [opening, setOpening] = useState(false);
  const handleClick = () => {
    setOpening(true);
    setTimeout(onNext, 2200);
  };
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
      style={{ background: "radial-gradient(ellipse at top, oklch(0.10 0.04 240), var(--obsidian))" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.2 }}
    >
      <Starfield density={100} />
      {/* Drifting clouds */}
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full blur-3xl animate-drift opacity-30"
          style={{
            width: 300 + i * 80,
            height: 120,
            left: `${i * 22}%`,
            top: `${20 + (i % 2) * 40}%`,
            background: "oklch(0.4 0.04 240)",
            animationDelay: `${i * 1.5}s`,
          }}
        />
      ))}

      <div className="relative flex flex-col items-center">
        <motion.div
          className="relative"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
        >
          <svg
            viewBox="0 0 400 500"
            className="w-[70vw] max-w-md drop-shadow-[0_0_60px_oklch(0.82_0.14_82/0.4)]"
          >
            <defs>
              <linearGradient id="goldGate" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="oklch(0.82 0.14 82)" />
                <stop offset="50%" stopColor="oklch(0.95 0.08 90)" />
                <stop offset="100%" stopColor="oklch(0.6 0.10 82)" />
              </linearGradient>
              <linearGradient id="emeraldCore" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="oklch(0.55 0.16 158)" />
                <stop offset="100%" stopColor="oklch(0.25 0.10 158)" />
              </linearGradient>
            </defs>
            {/* Arch frame */}
            <path
              d="M 50 480 L 50 200 Q 50 50 200 50 Q 350 50 350 200 L 350 480 Z"
              fill="url(#emeraldCore)"
              stroke="url(#goldGate)"
              strokeWidth="4"
            />
            {/* Door split */}
            <motion.g
              animate={opening ? { x: -120, opacity: 0 } : { x: 0, opacity: 1 }}
              transition={{ duration: 2, ease: [0.7, 0, 0.3, 1] }}
            >
              <path
                d="M 60 470 L 60 200 Q 60 60 200 60 L 200 470 Z"
                fill="oklch(0.08 0.03 158)"
                stroke="url(#goldGate)"
                strokeWidth="2"
              />
              {/* Geometric pattern */}
              {[0.25, 0.5, 0.75].map((y) => (
                <circle key={y} cx="130" cy={60 + y * 410} r="18" fill="none" stroke="url(#goldGate)" strokeWidth="1.5" />
              ))}
              <circle cx="190" cy="265" r="6" fill="url(#goldGate)" />
            </motion.g>
            <motion.g
              animate={opening ? { x: 120, opacity: 0 } : { x: 0, opacity: 1 }}
              transition={{ duration: 2, ease: [0.7, 0, 0.3, 1] }}
            >
              <path
                d="M 340 470 L 340 200 Q 340 60 200 60 L 200 470 Z"
                fill="oklch(0.08 0.03 158)"
                stroke="url(#goldGate)"
                strokeWidth="2"
              />
              {[0.25, 0.5, 0.75].map((y) => (
                <circle key={y} cx="270" cy={60 + y * 410} r="18" fill="none" stroke="url(#goldGate)" strokeWidth="1.5" />
              ))}
              <circle cx="210" cy="265" r="6" fill="url(#goldGate)" />
            </motion.g>
            {/* Inner glow when opening */}
            {opening && (
              <motion.rect
                x="60" y="60" width="280" height="410"
                fill="url(#goldGate)"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
              />
            )}
          </svg>
        </motion.div>

        {!opening && (
          <motion.button
            onClick={handleClick}
            className="mt-12 px-12 py-5 rounded-full bg-gold-gradient text-obsidian font-display text-base md:text-lg tracking-[0.35em] uppercase font-semibold shadow-gold"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.5, duration: 1 }}
            whileHover={{ scale: 1.05, letterSpacing: "0.45em" }}
            whileTap={{ scale: 0.95 }}
          >
            Begin The Journey
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}
