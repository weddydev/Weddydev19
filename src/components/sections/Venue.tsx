import { motion } from "framer-motion";
import { wedding } from "@/lib/wedding-config";

export function Venue() {
  return (
    <section className="relative py-32 px-4">
      <div className="text-center mb-12">
        <p className="font-arabic text-emerald text-xl mb-2">المكان</p>
        <h2 className="font-display text-5xl md:text-7xl text-gold-gradient">The Venue</h2>
      </div>

      <motion.div
        className="relative max-w-6xl mx-auto rounded-3xl overflow-hidden"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
        style={{ border: "1px solid oklch(0.82 0.14 82 / 0.3)", boxShadow: "var(--shadow-gold)" }}
      >
        {/* Cinematic illustration */}
        <div
          className="relative aspect-[16/9] flex items-end justify-center"
          style={{
            background:
              "linear-gradient(180deg, oklch(0.08 0.03 240) 0%, oklch(0.14 0.06 240) 40%, oklch(0.06 0.02 158) 100%)",
          }}
        >
          {/* Moon */}
          <div
            className="absolute top-8 right-12 h-24 w-24 rounded-full animate-glow-pulse"
            style={{ background: "radial-gradient(circle at 35% 35%, var(--glow), var(--silver))" }}
          />
          {/* Palace silhouette */}
          <svg viewBox="0 0 800 300" className="w-full">
            <defs>
              <linearGradient id="palaceGold" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="oklch(0.82 0.14 82)" />
                <stop offset="100%" stopColor="oklch(0.35 0.10 82)" />
              </linearGradient>
            </defs>
            <path
              d="M 0 300 L 0 220 L 80 220 L 80 180 Q 100 140 120 180 L 120 220 L 180 220 L 180 160 Q 220 80 260 160 L 260 220 L 320 220 L 320 140 Q 360 60 400 140 L 400 100 Q 440 20 480 100 L 480 140 L 520 140 L 520 220 L 580 220 L 580 160 Q 620 80 660 160 L 660 220 L 720 220 L 720 180 Q 740 140 760 180 L 760 220 L 800 220 L 800 300 Z"
              fill="url(#palaceGold)"
              opacity="0.85"
            />
            {/* windows */}
            {[60, 140, 240, 380, 460, 540, 640, 740].map((x) => (
              <rect key={x} x={x} y="200" width="6" height="14" fill="oklch(0.82 0.14 82)" opacity="0.9" />
            ))}
          </svg>
          {/* Animated route line */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 800 450">
            <motion.path
              d="M 50 400 Q 200 350 400 380 T 750 320"
              fill="none"
              stroke="oklch(0.82 0.14 82)"
              strokeWidth="2"
              strokeDasharray="6 6"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 3 }}
            />
          </svg>
        </div>

        <div className="p-8 md:p-12 text-center backdrop-blur-sm" style={{ background: "oklch(0.06 0.02 158 / 0.6)" }}>
          <h3 className="font-display text-3xl md:text-5xl text-gold-gradient mb-3">{wedding.venue.name}</h3>
          <p className="text-silver/70 tracking-[0.2em] uppercase text-sm mb-6">{wedding.venue.address}</p>
          <motion.a
            href={wedding.venue.maps}
            target="_blank"
            rel="noreferrer"
            className="inline-block px-10 py-4 rounded-full bg-gold-gradient text-obsidian font-display tracking-[0.3em] uppercase text-sm font-semibold shadow-gold"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Open Directions
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}
