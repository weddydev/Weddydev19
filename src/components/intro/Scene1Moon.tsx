import { motion } from "framer-motion";
import { Starfield } from "../celestial/Starfield";

export function Scene1Moon({ onNext }: { onNext: () => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.5 }}
    >
      <Starfield density={150} />
      <motion.div
        className="relative"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 3, delay: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Crescent moon via overlapping circles */}
        <div className="relative h-64 w-64 md:h-80 md:w-80">
          <div
            className="absolute inset-0 rounded-full animate-glow-pulse"
            style={{
              background: "radial-gradient(circle at 35% 35%, var(--glow), var(--silver) 50%, oklch(0.6 0.02 90) 100%)",
            }}
          />
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background: "var(--obsidian)",
              transform: "translate(22%, -8%) scale(0.95)",
            }}
          />
        </div>
        {/* Particles emitted */}
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute left-1/2 top-1/2 h-1 w-1 rounded-full bg-glow"
            style={{ boxShadow: "0 0 8px var(--glow)" }}
            initial={{ x: 0, y: 0, opacity: 0 }}
            animate={{
              x: Math.cos((i / 20) * Math.PI * 2) * 200,
              y: Math.sin((i / 20) * Math.PI * 2) * 200,
              opacity: [0, 1, 0],
            }}
            transition={{ duration: 4, delay: 2 + i * 0.1, repeat: Infinity, repeatDelay: 2 }}
          />
        ))}
      </motion.div>
      <motion.button
        onClick={onNext}
        className="absolute bottom-24 px-10 py-4 rounded-full border border-gold text-gold-gradient font-display text-lg tracking-[0.3em] uppercase hover:shadow-gold transition-all"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 4.5, duration: 1 }}
        whileHover={{ scale: 1.05 }}
      >
        Enter The Night
      </motion.button>
    </motion.div>
  );
}
