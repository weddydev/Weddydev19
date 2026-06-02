import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { wedding } from "@/lib/wedding-config";

export function LoveStory() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const pathLength = useTransform(scrollYProgress, [0.1, 0.9], [0, 1]);

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      <div className="text-center mb-20">
        <p className="font-arabic text-emerald text-xl mb-2">قصة حب</p>
        <h2 className="font-display text-5xl md:text-7xl text-gold-gradient">Our Journey</h2>
        <p className="mt-4 text-silver/60 tracking-[0.3em] uppercase text-xs">A pathway written in starlight</p>
      </div>

      <div className="relative max-w-5xl mx-auto px-4">
        {/* Glowing vertical path */}
        <svg
          className="absolute left-1/2 -translate-x-1/2 top-0 h-full w-8 hidden md:block"
          viewBox="0 0 30 1000"
          preserveAspectRatio="none"
        >
          <motion.path
            d="M 15 0 Q 5 200 15 400 Q 25 600 15 800 Q 5 950 15 1000"
            fill="none"
            stroke="url(#pathGold)"
            strokeWidth="2"
            style={{ pathLength, filter: "drop-shadow(0 0 8px var(--gold))" }}
          />
          <defs>
            <linearGradient id="pathGold" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="oklch(0.82 0.14 82)" />
              <stop offset="100%" stopColor="oklch(0.55 0.16 158)" />
            </linearGradient>
          </defs>
        </svg>

        <div className="space-y-32 md:space-y-40">
          {wedding.story.map((chapter, i) => (
            <motion.div
              key={i}
              className={`relative flex flex-col md:flex-row items-center gap-8 ${
                i % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Checkpoint orb */}
              <div className="absolute left-1/2 -translate-x-1/2 z-10 hidden md:block">
                <div className="relative">
                  <div
                    className="h-6 w-6 rounded-full animate-glow-pulse"
                    style={{ background: "var(--gradient-gold)" }}
                  />
                  <div className="absolute inset-0 rounded-full bg-gold/20 animate-ping" />
                </div>
              </div>

              <div className="md:w-1/2" />
              <div className="md:w-1/2 md:px-12">
                <motion.div
                  className="relative p-8 rounded-lg backdrop-blur-sm overflow-hidden group"
                  style={{
                    background: "linear-gradient(135deg, oklch(0.10 0.03 158 / 0.6), oklch(0.06 0.01 240 / 0.6))",
                    border: "1px solid oklch(0.82 0.14 82 / 0.3)",
                  }}
                  whileHover={{ scale: 1.02, boxShadow: "var(--shadow-gold)" }}
                >
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity animate-shimmer pointer-events-none" />
                  <div className="text-xs tracking-[0.4em] uppercase text-emerald mb-2">{chapter.year}</div>
                  <h3 className="font-display text-3xl md:text-4xl text-gold-gradient mb-4">{chapter.title}</h3>
                  <p className="text-silver/80 leading-relaxed">{chapter.text}</p>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
