import { motion } from "framer-motion";
import { wedding } from "@/lib/wedding-config";
import { Starfield, GoldenParticles } from "../celestial/Starfield";

function Lantern({ delay, x }: { delay: number; x: number }) {
  return (
    <motion.div
      className="absolute bottom-0"
      style={{ left: `${x}%` }}
      initial={{ y: 0, opacity: 0 }}
      animate={{ y: -1200, opacity: [0, 1, 1, 0] }}
      transition={{ duration: 18, delay, repeat: Infinity, ease: "linear" }}
    >
      <div className="relative">
        <div
          className="h-10 w-7 rounded-md animate-glow-pulse"
          style={{
            background: "linear-gradient(180deg, oklch(0.85 0.14 82), oklch(0.55 0.18 40))",
            boxShadow: "0 0 24px oklch(0.85 0.14 82 / 0.8)",
          }}
        />
        <div className="mx-auto h-3 w-[1px] bg-gold/40" />
      </div>
    </motion.div>
  );
}

export function Hero() {
  const groom = wedding.groom.split("");
  const bride = wedding.bride.split("");
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <Starfield density={120} />
      <GoldenParticles count={25} />
      {/* Drifting clouds */}
      {Array.from({ length: 4 }).map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full blur-3xl animate-drift opacity-20"
          style={{
            width: 400 + i * 100,
            height: 160,
            left: `${i * 28 - 10}%`,
            top: `${15 + (i % 2) * 50}%`,
            background: "oklch(0.5 0.04 240)",
            animationDelay: `${i * 2}s`,
          }}
        />
      ))}
      {/* Lanterns */}
      {Array.from({ length: 8 }).map((_, i) => (
        <Lantern key={i} delay={i * 2.2} x={5 + i * 12} />
      ))}

      {/* Big moon */}
      <motion.div
        className="absolute top-[8%] right-[10%] h-40 w-40 md:h-56 md:w-56 rounded-full animate-glow-pulse"
        style={{
          background: "radial-gradient(circle at 35% 35%, var(--glow), var(--silver) 55%, oklch(0.55 0.02 90))",
        }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.9 }}
        transition={{ duration: 2, delay: 0.5 }}
      />

      <div className="relative z-10 text-center px-6">
        <motion.div
          className="font-arabic text-3xl md:text-5xl text-gold-gradient mb-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          style={{ filter: "drop-shadow(0 0 30px oklch(0.82 0.14 82 / 0.6))" }}
        >
          {wedding.arabicNames}
        </motion.div>

        <h1 className="font-display text-6xl md:text-9xl leading-[0.95] tracking-tight">
          <span className="block">
            {bride.map((c, i) => (
              <motion.span
                key={i}
                className="inline-block text-gold-gradient"
                initial={{ opacity: 0, y: 60, rotateX: 90 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ delay: 0.8 + i * 0.08, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              >
                {c}
              </motion.span>
            ))}
          </span>
          <motion.span
            className="block font-arabic text-3xl md:text-5xl my-3 text-silver/70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6 }}
          >
            &amp;
          </motion.span>
          <span className="block">
            {groom.map((c, i) => (
              <motion.span
                key={i}
                className="inline-block text-gold-gradient"
                initial={{ opacity: 0, y: 60, rotateX: 90 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ delay: 1.8 + i * 0.08, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              >
                {c}
              </motion.span>
            ))}
          </span>
        </h1>

        <motion.div
          className="mt-10 flex flex-col items-center gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.6, duration: 1 }}
        >
          <div className="h-[1px] w-32 bg-gold/50" />
          <p className="text-xs md:text-sm tracking-[0.5em] uppercase text-silver/70">
            {wedding.dateLabel}
          </p>
          <p className="text-xs tracking-[0.3em] uppercase text-emerald">{wedding.venue.name}</p>
        </motion.div>

        <motion.div
          className="absolute left-1/2 -translate-x-1/2 mt-20 text-silver/40 text-xs tracking-[0.4em] uppercase"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: [0, 1, 0], y: [0, 10, 0] }}
          transition={{ delay: 3, duration: 2.5, repeat: Infinity }}
        >
          ↓ Scroll ↓
        </motion.div>
      </div>
    </section>
  );
}
