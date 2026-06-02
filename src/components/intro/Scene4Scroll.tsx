import { motion } from "framer-motion";
import { useEffect } from "react";

export function Scene4Scroll({ onNext }: { onNext: () => void }) {
  useEffect(() => {
    const t = setTimeout(onNext, 3200);
    return () => clearTimeout(t);
  }, [onNext]);
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <motion.div
        initial={{ scale: 0.3, rotateX: 90, opacity: 0 }}
        animate={{ scale: [0.3, 1, 8], rotateX: [90, 0, 0], opacity: [0, 1, 0] }}
        transition={{ duration: 3, times: [0, 0.4, 1], ease: [0.7, 0, 0.3, 1] }}
        className="relative w-[80vw] max-w-2xl aspect-[3/2]"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div
          className="absolute inset-0 rounded-lg shadow-gold"
          style={{
            background: "linear-gradient(180deg, #f4e6c0 0%, #e8d49a 50%, #d4b876 100%)",
          }}
        />
        <div className="absolute inset-6 border-2 border-double" style={{ borderColor: "#8a6a2a" }}>
          <div className="flex h-full flex-col items-center justify-center px-6 text-center">
            <div className="font-arabic text-2xl md:text-4xl text-emerald-deep">بسم الله</div>
            <div className="mt-4 font-display text-2xl md:text-4xl" style={{ color: "#3a2a08" }}>
              You Are Invited
            </div>
            <div className="mt-2 text-xs md:text-sm tracking-[0.3em] uppercase" style={{ color: "#6b4a1a" }}>
              Into another world
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
