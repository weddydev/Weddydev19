import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { waLink, wedding } from "@/lib/wedding-config";

const seedDuas = [
  "May Allah bless your union with sabr and rahma.",
  "Barakallahu lakuma — a love written in the heavens.",
  "Wishing you a lifetime under His mercy.",
  "May your home be filled with light and laughter.",
  "Ameen — a duniya and akhira together.",
];

export function WallOfDuas() {
  const [duas, setDuas] = useState(
    seedDuas.map((t, i) => ({ id: i, text: t, x: 10 + (i * 17) % 80, key: i })),
  );
  const [text, setText] = useState("");
  const [flying, setFlying] = useState<{ id: number; x: number; text: string } | null>(null);

  const launch = () => {
    if (!text.trim()) return;
    const id = Date.now();
    const x = 20 + Math.random() * 60;
    setFlying({ id, x, text });
    setDuas((d) => [...d, { id, text, x, key: id }]);
    window.open(waLink(`A Dua for ${wedding.bride} & ${wedding.groom}: ${text}`), "_blank");
    setText("");
    setTimeout(() => setFlying(null), 6000);
  };

  return (
    <section className="relative py-32 px-4 overflow-hidden">
      <div className="text-center mb-12">
        <p className="font-arabic text-emerald text-xl mb-2">جدار الدعاء</p>
        <h2 className="font-display text-5xl md:text-7xl text-gold-gradient">Wall of Duas</h2>
        <p className="mt-4 text-silver/60 tracking-[0.3em] uppercase text-xs">Send a lantern to the sky</p>
      </div>

      <div
        className="relative max-w-5xl mx-auto h-[480px] rounded-2xl overflow-hidden"
        style={{
          background: "radial-gradient(ellipse at bottom, oklch(0.12 0.05 158), oklch(0.04 0.01 240))",
          border: "1px solid oklch(0.82 0.14 82 / 0.25)",
        }}
      >
        {/* Existing lanterns */}
        {duas.map((d, i) => (
          <motion.div
            key={d.key}
            className="absolute"
            style={{ left: `${d.x}%`, bottom: 0 }}
            initial={{ y: 0, opacity: 0 }}
            animate={{ y: -200 - (i % 5) * 40, opacity: [0, 1, 0.8] }}
            transition={{ duration: 6, delay: i * 0.2, ease: "easeOut" }}
          >
            <Lantern text={d.text} />
          </motion.div>
        ))}
        {/* Newly launched lantern flying away */}
        <AnimatePresence>
          {flying && (
            <motion.div
              key={flying.id}
              className="absolute"
              style={{ left: `${flying.x}%`, bottom: 0 }}
              initial={{ y: 0, opacity: 0 }}
              animate={{ y: -600, opacity: [0, 1, 1, 0] }}
              transition={{ duration: 6, ease: "easeOut" }}
            >
              <Lantern text={flying.text} highlighted />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Input panel */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[92%] max-w-lg z-10">
          <div
            className="flex flex-col sm:flex-row gap-2 p-2 rounded-full backdrop-blur-md"
            style={{ background: "oklch(0.06 0.02 158 / 0.7)", border: "1px solid oklch(0.82 0.14 82 / 0.4)" }}
          >
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Write your dua..."
              className="flex-1 bg-transparent px-5 py-3 text-silver placeholder:text-silver/40 focus:outline-none text-sm"
              maxLength={140}
            />
            <button
              onClick={launch}
              className="px-6 py-3 rounded-full bg-gold-gradient text-obsidian font-display text-xs tracking-[0.3em] uppercase font-semibold"
            >
              Release
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Lantern({ text, highlighted }: { text: string; highlighted?: boolean }) {
  return (
    <div className="relative flex flex-col items-center group">
      <div
        className={`relative h-14 w-10 rounded-md ${highlighted ? "animate-glow-pulse" : ""}`}
        style={{
          background: "linear-gradient(180deg, oklch(0.85 0.14 82), oklch(0.55 0.18 40))",
          boxShadow: highlighted
            ? "0 0 40px oklch(0.85 0.14 82 / 0.9), 0 0 80px oklch(0.85 0.14 82 / 0.4)"
            : "0 0 16px oklch(0.85 0.14 82 / 0.6)",
        }}
      >
        <div className="absolute inset-x-0 -top-1 h-1 bg-emerald-deep rounded-full" />
        <div className="absolute inset-x-0 -bottom-1 h-1 bg-emerald-deep rounded-full" />
      </div>
      <div className="mx-auto h-3 w-[1px] bg-gold/40" />
      <div className="absolute top-16 w-40 -translate-x-1/2 left-1/2 text-center text-[10px] text-silver/0 group-hover:text-silver/90 transition bg-obsidian/80 backdrop-blur px-2 py-1 rounded">
        {text}
      </div>
    </div>
  );
}
