import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { wedding } from "@/lib/wedding-config";

export function Finale() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const moonScale = useTransform(scrollYProgress, [0, 0.6], [0.5, 2]);
  const moonGlow = useTransform(scrollYProgress, [0, 0.6], [0.3, 1]);
  const cloudL = useTransform(scrollYProgress, [0, 0.6], [0, -300]);
  const cloudR = useTransform(scrollYProgress, [0, 0.6], [0, 300]);
  const palaceOpacity = useTransform(scrollYProgress, [0.3, 0.6], [0, 1]);

  return (
    <section ref={ref} className="relative min-h-[180vh] py-20 px-4 overflow-hidden">
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        {/* Moon */}
        <motion.div
          className="absolute top-1/4 h-60 w-60 md:h-80 md:w-80 rounded-full"
          style={{
            scale: moonScale,
            opacity: moonGlow,
            background: "radial-gradient(circle at 35% 35%, var(--glow), var(--silver) 50%, oklch(0.55 0.02 90))",
            boxShadow: "0 0 200px oklch(0.95 0.05 90 / 0.7)",
          }}
        />
        {/* Parting clouds */}
        <motion.div
          className="absolute left-0 top-1/3 h-40 w-1/2 rounded-full blur-3xl"
          style={{ x: cloudL, background: "oklch(0.4 0.04 240)", opacity: 0.5 }}
        />
        <motion.div
          className="absolute right-0 top-1/3 h-40 w-1/2 rounded-full blur-3xl"
          style={{ x: cloudR, background: "oklch(0.4 0.04 240)", opacity: 0.5 }}
        />

        {/* Palace */}
        <motion.svg
          viewBox="0 0 800 300"
          className="absolute bottom-0 w-full max-w-4xl"
          style={{ opacity: palaceOpacity }}
        >
          <defs>
            <linearGradient id="finalePalace" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="oklch(0.85 0.14 82)" />
              <stop offset="100%" stopColor="oklch(0.30 0.10 82)" />
            </linearGradient>
          </defs>
          <path
            d="M 0 300 L 0 230 L 100 230 L 100 180 Q 130 130 160 180 L 160 230 L 240 230 L 240 150 Q 290 80 340 150 L 340 230 L 400 230 L 400 110 Q 450 30 500 110 L 500 230 L 560 230 L 560 150 Q 610 80 660 150 L 660 230 L 740 230 L 740 180 Q 770 130 800 180 L 800 300 Z"
            fill="url(#finalePalace)"
          />
        </motion.svg>

        {/* Rising lanterns */}
        {Array.from({ length: 25 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute bottom-0 h-6 w-4 rounded-md"
            style={{
              left: `${(i * 4) % 100}%`,
              background: "linear-gradient(180deg, oklch(0.85 0.14 82), oklch(0.5 0.18 40))",
              boxShadow: "0 0 20px oklch(0.85 0.14 82)",
            }}
            initial={{ y: 0, opacity: 0 }}
            whileInView={{ y: -800 - (i % 5) * 100, opacity: [0, 1, 0.8, 0] }}
            viewport={{ once: false }}
            transition={{ duration: 10, delay: i * 0.3, repeat: Infinity, ease: "easeOut" }}
          />
        ))}

        {/* Couple silhouette */}
        <motion.svg
          viewBox="0 0 200 200"
          className="absolute bottom-0 w-40 md:w-56"
          style={{ opacity: palaceOpacity }}
        >
          <path
            d="M 70 200 L 70 130 Q 70 100 85 95 Q 85 80 95 80 Q 105 80 105 95 Q 115 100 115 130 L 115 200 Z"
            fill="oklch(0.05 0.01 240)"
          />
          <path
            d="M 105 200 L 105 130 Q 105 95 120 90 Q 120 70 135 70 Q 150 70 150 90 Q 160 95 160 130 L 160 200 Z"
            fill="oklch(0.05 0.01 240)"
          />
        </motion.svg>

        {/* Text */}
        <motion.div
          className="relative z-10 text-center px-6"
          style={{ opacity: palaceOpacity }}
        >
          <div className="font-arabic text-3xl md:text-5xl text-gold-gradient mb-6 animate-glow-pulse">
            {wedding.arabicNames}
          </div>
          <p className="font-display text-2xl md:text-4xl text-silver/90 italic mb-6">
            "Your presence will complete our happiness."
          </p>
          <p className="font-display text-3xl md:text-5xl text-gold-gradient">See you at our Nikah</p>
          <p className="mt-4 font-arabic text-2xl md:text-3xl text-emerald">إن شاء الله · In Sha Allah</p>
        </motion.div>
      </div>
    </section>
  );
}
