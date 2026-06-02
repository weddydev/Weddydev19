import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { waLink, wedding } from "@/lib/wedding-config";

export function RSVP() {
  const [name, setName] = useState("");
  const [count, setCount] = useState(1);
  const [status, setStatus] = useState<"yes" | "no">("yes");
  const [launched, setLaunched] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;
    setLaunched(true);
    const msg = `RSVP for ${wedding.bride} & ${wedding.groom}\nName: ${name}\nGuests: ${count}\nAttending: ${status.toUpperCase()}`;
    setTimeout(() => window.open(waLink(msg), "_blank"), 1200);
    setTimeout(() => setLaunched(false), 4500);
  };

  return (
    <section className="relative py-32 px-4 overflow-hidden">
      <div className="text-center mb-12">
        <p className="font-arabic text-emerald text-xl mb-2">تأكيد الحضور</p>
        <h2 className="font-display text-5xl md:text-7xl text-gold-gradient">Your Presence</h2>
        <p className="mt-4 text-silver/60 tracking-[0.3em] uppercase text-xs">Send your reply to the stars</p>
      </div>

      <motion.form
        onSubmit={submit}
        className="relative max-w-xl mx-auto p-8 md:p-10 rounded-2xl space-y-6"
        style={{
          background: "linear-gradient(135deg, oklch(0.10 0.04 158 / 0.6), oklch(0.06 0.02 240 / 0.6))",
          border: "1px solid oklch(0.82 0.14 82 / 0.4)",
          boxShadow: "var(--shadow-gold)",
        }}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <Field label="Your Name">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-transparent border-b border-gold/40 py-2 text-silver focus:outline-none focus:border-gold transition"
            required
          />
        </Field>
        <Field label="Number of Guests">
          <input
            type="number"
            min={1}
            max={10}
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            className="w-full bg-transparent border-b border-gold/40 py-2 text-silver focus:outline-none focus:border-gold transition"
          />
        </Field>
        <Field label="Will you attend?">
          <div className="flex gap-3 mt-2">
            {(["yes", "no"] as const).map((v) => (
              <button
                type="button"
                key={v}
                onClick={() => setStatus(v)}
                className={`flex-1 py-3 rounded-full text-xs tracking-[0.3em] uppercase transition ${
                  status === v
                    ? "bg-gold-gradient text-obsidian font-semibold"
                    : "border border-gold/40 text-silver/70 hover:border-gold"
                }`}
              >
                {v === "yes" ? "Joyfully" : "Regretfully"}
              </button>
            ))}
          </div>
        </Field>
        <motion.button
          type="submit"
          className="w-full py-4 rounded-full bg-emerald-gradient text-glow font-display tracking-[0.3em] uppercase text-sm shadow-emerald"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Release My Reply
        </motion.button>
      </motion.form>

      <AnimatePresence>
        {launched && (
          <motion.div
            className="fixed left-1/2 bottom-0 z-[60] pointer-events-none"
            initial={{ y: 0, opacity: 0, x: "-50%" }}
            animate={{ y: -window.innerHeight - 100, opacity: [0, 1, 1, 0], x: "-50%" }}
            transition={{ duration: 4, ease: "easeOut" }}
          >
            <div
              className="relative h-20 w-14 rounded-md animate-glow-pulse"
              style={{
                background: "linear-gradient(180deg, oklch(0.9 0.14 82), oklch(0.55 0.2 40))",
                boxShadow: "0 0 60px oklch(0.85 0.14 82), 0 0 120px oklch(0.85 0.14 82 / 0.5)",
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-[10px] tracking-[0.4em] uppercase text-silver/60">{label}</span>
      {children}
    </label>
  );
}
