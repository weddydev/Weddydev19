import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { wedding } from "@/lib/wedding-config";

function diff(to: Date) {
  const ms = Math.max(0, to.getTime() - Date.now());
  const d = Math.floor(ms / 86400000);
  const h = Math.floor((ms % 86400000) / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  return { d, h, m, s };
}

export function Countdown() {
  const [t, setT] = useState(diff(wedding.date));
  useEffect(() => {
    const id = setInterval(() => setT(diff(wedding.date)), 1000);
    return () => clearInterval(id);
  }, []);
  const items = [
    { label: "Days", value: t.d },
    { label: "Hours", value: t.h },
    { label: "Minutes", value: t.m },
    { label: "Seconds", value: t.s },
  ];

  return (
    <section className="relative py-32 px-4 overflow-hidden">
      <div className="relative max-w-3xl mx-auto">
        {/* Glowing moon backdrop */}
        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[28rem] w-[28rem] md:h-[34rem] md:w-[34rem] rounded-full"
          style={{
            background: "radial-gradient(circle, oklch(0.95 0.05 90 / 0.18) 0%, oklch(0.6 0.04 158 / 0.05) 50%, transparent 70%)",
          }}
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 6, repeat: Infinity }}
        />
        {/* Orbit dots */}
        {[160, 200, 240].map((r, i) => (
          <div key={r} className="absolute left-1/2 top-1/2" style={{ width: 0, height: 0 }}>
            <div
              className="absolute"
              style={{
                width: r * 2,
                height: r * 2,
                left: -r,
                top: -r,
                borderRadius: "50%",
                border: "1px dashed oklch(0.82 0.14 82 / 0.15)",
                animation: `spin ${30 + i * 10}s linear infinite`,
              }}
            >
              <span
                className="absolute h-2 w-2 rounded-full bg-gold"
                style={{ top: -4, left: r - 4, boxShadow: "0 0 8px var(--gold)" }}
              />
            </div>
          </div>
        ))}
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>

        <div className="relative z-10 text-center">
          <p className="font-arabic text-emerald text-xl mb-2">العد التنازلي</p>
          <h2 className="font-display text-4xl md:text-6xl text-gold-gradient mb-12">Until We Unite</h2>
          <div className="grid grid-cols-4 gap-3 md:gap-6 max-w-2xl mx-auto">
            {items.map((it) => (
              <motion.div
                key={it.label}
                className="relative p-3 md:p-6 rounded-xl backdrop-blur-md"
                style={{
                  background: "oklch(0.10 0.04 158 / 0.5)",
                  border: "1px solid oklch(0.82 0.14 82 / 0.35)",
                  boxShadow: "0 0 30px oklch(0.82 0.14 82 / 0.15)",
                }}
                whileHover={{ y: -4 }}
              >
                <div className="font-display text-3xl md:text-6xl text-gold-gradient tabular-nums">
                  {String(it.value).padStart(2, "0")}
                </div>
                <div className="mt-1 text-[10px] md:text-xs tracking-[0.3em] uppercase text-silver/60">
                  {it.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
