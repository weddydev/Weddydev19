import { motion } from "framer-motion";
import { wedding } from "@/lib/wedding-config";

export function Family() {
  return (
    <section className="relative py-32 px-4">
      <div className="text-center mb-16">
        <p className="font-arabic text-emerald text-xl mb-2">العائلة</p>
        <h2 className="font-display text-5xl md:text-7xl text-gold-gradient">Royal Houses</h2>
      </div>
      <div className="max-w-5xl mx-auto grid gap-10 md:grid-cols-2">
        {wedding.family.map((f, i) => (
          <motion.div
            key={f.side}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2, duration: 1 }}
            className="relative p-1 rounded-xl bg-gold-gradient shadow-gold"
          >
            <div
              className="rounded-[10px] p-10 text-center"
              style={{ background: "linear-gradient(180deg, oklch(0.08 0.03 240), oklch(0.10 0.05 158))" }}
            >
              <div className="font-arabic text-emerald text-2xl mb-4">❋ ✺ ❋</div>
              <p className="text-xs tracking-[0.4em] uppercase text-silver/60 mb-3">{f.side}</p>
              <div className="font-display text-2xl md:text-3xl text-gold-gradient">
                {f.names.map((n) => (
                  <div key={n}>{n}</div>
                ))}
              </div>
              <div className="h-[1px] w-16 bg-gold/40 mx-auto my-5" />
              <p className="text-silver/70 text-sm">{f.note}</p>
              <p className="mt-6 italic text-silver/50 text-sm">
                "Request the honour of your presence."
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
