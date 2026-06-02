import { motion } from "framer-motion";
import { useState } from "react";
import { wedding } from "@/lib/wedding-config";

function CrystalCard({ event, index }: { event: (typeof wedding.events)[number]; index: number }) {
  const [rot, setRot] = useState({ x: 0, y: 0 });
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setRot({ x: -y * 12, y: x * 12 });
  };
  return (
    <motion.div
      className="relative h-[420px] perspective-1000"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 1, ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: 1200 }}
    >
      <div
        onMouseMove={onMove}
        onMouseLeave={() => setRot({ x: 0, y: 0 })}
        className="relative h-full rounded-2xl p-8 flex flex-col items-center justify-center text-center overflow-hidden cursor-pointer transition-transform duration-300"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.14 0.05 158 / 0.85), oklch(0.06 0.02 240 / 0.85))",
          border: "1px solid oklch(0.82 0.14 82 / 0.4)",
          boxShadow: "0 0 50px oklch(0.55 0.16 158 / 0.25), inset 0 0 50px oklch(0.82 0.14 82 / 0.05)",
          transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg)`,
          transformStyle: "preserve-3d",
        }}
      >
        {/* Moving gold reflection */}
        <div
          className="absolute inset-0 opacity-60 pointer-events-none"
          style={{
            background:
              "linear-gradient(115deg, transparent 30%, oklch(0.82 0.14 82 / 0.25) 50%, transparent 70%)",
            transform: `translateX(${rot.y * 8}px) translateY(${rot.x * 8}px)`,
          }}
        />
        {/* Corner ornaments */}
        {["top-3 left-3", "top-3 right-3", "bottom-3 left-3", "bottom-3 right-3"].map((p) => (
          <div key={p} className={`absolute ${p} h-6 w-6 border-gold`} style={{
            borderTopWidth: p.includes("top") ? 1 : 0,
            borderBottomWidth: p.includes("bottom") ? 1 : 0,
            borderLeftWidth: p.includes("left") ? 1 : 0,
            borderRightWidth: p.includes("right") ? 1 : 0,
          }} />
        ))}

        <div className="text-5xl text-gold-gradient mb-4 animate-glow-pulse">{event.icon}</div>
        <h3 className="font-display text-4xl text-gold-gradient mb-3">{event.name}</h3>
        <div className="h-[1px] w-16 bg-gold/50 my-3" />
        <p className="text-emerald text-sm tracking-[0.2em] uppercase mb-4">{event.date}</p>
        <p className="text-silver/70 leading-relaxed">{event.desc}</p>
      </div>
    </motion.div>
  );
}

export function Events() {
  return (
    <section className="relative py-32 px-4">
      <div className="text-center mb-16">
        <p className="font-arabic text-emerald text-xl mb-2">المناسبات</p>
        <h2 className="font-display text-5xl md:text-7xl text-gold-gradient">Wedding Events</h2>
        <p className="mt-4 text-silver/60 tracking-[0.3em] uppercase text-xs">Three nights of light</p>
      </div>
      <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-3">
        {wedding.events.map((e, i) => <CrystalCard key={e.name} event={e} index={i} />)}
      </div>
    </section>
  );
}
