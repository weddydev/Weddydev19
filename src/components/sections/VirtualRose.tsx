import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

function Petal({ i }: { i: number }) {
  const x = Math.random() * 100;
  const drift = (Math.random() - 0.5) * 200;
  const rotate = Math.random() * 720 - 360;
  const dur = 5 + Math.random() * 4;
  const delay = Math.random() * 2;
  const size = 14 + Math.random() * 16;
  return (
    <motion.div
      className="absolute"
      style={{ left: `${x}%`, top: -40 }}
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: window.innerHeight + 40, x: drift, opacity: [0, 1, 1, 0], rotate }}
      transition={{ duration: dur, delay, ease: "easeIn" }}
    >
      <svg width={size} height={size} viewBox="0 0 24 24">
        <path
          d="M12 2 Q 18 8 12 14 Q 6 8 12 2 Z M12 14 Q 18 18 12 22 Q 6 18 12 14 Z"
          fill={`oklch(0.6 0.2 ${i % 2 ? 20 : 350})`}
          opacity="0.85"
        />
      </svg>
    </motion.div>
  );
}

export function VirtualRose() {
  const [burst, setBurst] = useState(0);
  return (
    <section className="relative py-24 px-4 text-center">
      <h2 className="font-display text-3xl md:text-5xl text-gold-gradient mb-3">Send A Virtual Rose</h2>
      <p className="text-silver/60 text-xs tracking-[0.3em] uppercase mb-8">A petal of love from afar</p>
      <motion.button
        onClick={() => setBurst((b) => b + 1)}
        className="px-10 py-4 rounded-full bg-gold-gradient text-obsidian font-display tracking-[0.3em] uppercase text-sm font-semibold shadow-gold"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        🌹 Release Petals
      </motion.button>

      <AnimatePresence>
        {burst > 0 && (
          <div key={burst} className="fixed inset-0 pointer-events-none z-[55] overflow-hidden">
            {Array.from({ length: 80 }).map((_, i) => (
              <Petal key={`${burst}-${i}`} i={i} />
            ))}
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
