import { motion, AnimatePresence } from "framer-motion";
import { useMemo, useState } from "react";

const stars = [
  { x: 15, y: 30, label: "First Glance" },
  { x: 32, y: 65, label: "Coffee in Cairo" },
  { x: 50, y: 25, label: "Sunset in Madinah" },
  { x: 65, y: 60, label: "Family Dinner" },
  { x: 80, y: 35, label: "The Proposal" },
  { x: 25, y: 80, label: "Henna Night" },
  { x: 70, y: 85, label: "Rings" },
];

// build connecting lines
const lines = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [1, 5],
  [3, 6],
];

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);
  const bgStars = useMemo(
    () => Array.from({ length: 60 }, () => ({ x: Math.random() * 100, y: Math.random() * 100, s: Math.random() * 1.5 + 0.4 })),
    [],
  );

  return (
    <section className="relative py-32 px-4 overflow-hidden">
      <div className="text-center mb-12">
        <p className="font-arabic text-emerald text-xl mb-2">المعرض</p>
        <h2 className="font-display text-5xl md:text-7xl text-gold-gradient">Memory Constellation</h2>
        <p className="mt-4 text-silver/60 tracking-[0.3em] uppercase text-xs">Tap a star to recall a moment</p>
      </div>
      <div
        className="relative max-w-6xl mx-auto aspect-[16/10] rounded-2xl overflow-hidden"
        style={{
          background: "radial-gradient(ellipse at center, oklch(0.10 0.04 240), oklch(0.04 0.01 240))",
          border: "1px solid oklch(0.82 0.14 82 / 0.25)",
        }}
      >
        {bgStars.map((s, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-glow animate-twinkle"
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: s.s,
              height: s.s,
              animationDelay: `${i * 0.1}s`,
              boxShadow: "0 0 4px var(--glow)",
            }}
          />
        ))}

        <svg className="absolute inset-0 h-full w-full">
          {lines.map(([a, b], i) => (
            <motion.line
              key={i}
              x1={`${stars[a].x}%`}
              y1={`${stars[a].y}%`}
              x2={`${stars[b].x}%`}
              y2={`${stars[b].y}%`}
              stroke="oklch(0.82 0.14 82 / 0.4)"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2, delay: i * 0.2 }}
            />
          ))}
        </svg>

        {stars.map((s, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className="absolute -translate-x-1/2 -translate-y-1/2 group"
            style={{ left: `${s.x}%`, top: `${s.y}%` }}
          >
            <span
              className="block h-4 w-4 rounded-full animate-glow-pulse"
              style={{ background: "var(--gradient-gold)" }}
            />
            <span className="absolute left-1/2 top-6 -translate-x-1/2 whitespace-nowrap text-[10px] tracking-[0.3em] uppercase text-silver/0 group-hover:text-silver/80 transition">
              {s.label}
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-obsidian/95 backdrop-blur-md p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              className="relative max-w-3xl w-full aspect-video rounded-2xl overflow-hidden flex items-center justify-center"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.14 0.06 158), oklch(0.10 0.04 240))",
                border: "1px solid oklch(0.82 0.14 82 / 0.4)",
                boxShadow: "var(--shadow-gold)",
              }}
            >
              <div className="text-center px-8">
                <div className="font-arabic text-emerald text-2xl mb-3">❋</div>
                <h3 className="font-display text-4xl md:text-5xl text-gold-gradient mb-3">
                  {stars[active].label}
                </h3>
                <p className="text-silver/70">A moment frozen in starlight, kept forever in our hearts.</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
