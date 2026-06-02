import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { wedding } from "@/lib/wedding-config";

export function Scene3Scratch({ onNext }: { onNext: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const particlesRef = useRef<
    { x: number; y: number; vx: number; vy: number; life: number; size: number }[]
  >([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const size = Math.min(window.innerWidth * 0.85, 460);
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d")!;

    // Draw golden seal
    const grd = ctx.createRadialGradient(size / 2, size / 2, 10, size / 2, size / 2, size / 2);
    grd.addColorStop(0, "#f5d77a");
    grd.addColorStop(0.5, "#c9a14a");
    grd.addColorStop(1, "#6b4a1a");
    ctx.fillStyle = grd;
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size / 2 - 4, 0, Math.PI * 2);
    ctx.fill();

    // Ornament rings
    ctx.strokeStyle = "rgba(255,240,180,0.6)";
    ctx.lineWidth = 2;
    [0.42, 0.36, 0.3].forEach((r) => {
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, size * r, 0, Math.PI * 2);
      ctx.stroke();
    });
    // Inner star pattern
    ctx.strokeStyle = "rgba(80,40,10,0.5)";
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(size / 2, size / 2);
      ctx.lineTo(size / 2 + Math.cos(a) * size * 0.3, size / 2 + Math.sin(a) * size * 0.3);
      ctx.stroke();
    }
    // Text
    ctx.fillStyle = "#3a2a08";
    ctx.font = `600 ${size * 0.06}px "Cormorant Garamond", serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("REVEAL THE", size / 2, size / 2 - size * 0.045);
    ctx.fillText("WEDDING", size / 2, size / 2 + size * 0.045);

    ctx.globalCompositeOperation = "destination-out";

    let scratched = 0;
    const total = size * size;
    let drawing = false;
    let lastX = 0;
    let lastY = 0;

    const getPos = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: ((e.clientX - rect.left) / rect.width) * canvas.width,
        y: ((e.clientY - rect.top) / rect.height) * canvas.height,
      };
    };

    const scratch = (x: number, y: number) => {
      ctx.beginPath();
      ctx.lineWidth = 50;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.moveTo(lastX, lastY);
      ctx.lineTo(x, y);
      ctx.stroke();
      scratched += Math.hypot(x - lastX, y - lastY) * 50;
      lastX = x;
      lastY = y;
      // Emit particles
      for (let i = 0; i < 3; i++) {
        particlesRef.current.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 4,
          vy: -Math.random() * 4 - 1,
          life: 1,
          size: Math.random() * 3 + 1,
        });
      }
      const pct = Math.min(1, scratched / total);
      setProgress(pct);
      if (pct > 0.45 && !done) {
        setDone(true);
        setTimeout(() => {
          // Clear fully
          ctx.globalCompositeOperation = "destination-out";
          ctx.fillRect(0, 0, size, size);
          setTimeout(onNext, 1800);
        }, 600);
      }
    };

    const onDown = (e: PointerEvent) => {
      drawing = true;
      const p = getPos(e);
      lastX = p.x;
      lastY = p.y;
    };
    const onMove = (e: PointerEvent) => {
      if (!drawing) return;
      const p = getPos(e);
      scratch(p.x, p.y);
    };
    const onUp = () => (drawing = false);

    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [done, onNext]);

  // Particle render loop
  useEffect(() => {
    let id: number;
    const overlay = document.getElementById("scratch-particles") as HTMLCanvasElement | null;
    if (!overlay) return;
    overlay.width = overlay.clientWidth;
    overlay.height = overlay.clientHeight;
    const ctx = overlay.getContext("2d")!;
    const loop = () => {
      ctx.clearRect(0, 0, overlay.width, overlay.height);
      const ps = particlesRef.current;
      for (let i = ps.length - 1; i >= 0; i--) {
        const p = ps[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.15;
        p.life -= 0.02;
        if (p.life <= 0) {
          ps.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = p.life;
        ctx.fillStyle = "#f5d77a";
        ctx.shadowColor = "#f5d77a";
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      id = requestAnimationFrame(loop);
    };
    id = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-obsidian px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
    >
      <motion.p
        className="mb-8 text-center font-display text-sm md:text-base tracking-[0.4em] uppercase text-silver/70"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        Scratch the royal seal
      </motion.p>

      <div className="relative">
        {/* Hidden reveal underneath */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center text-center"
          style={{
            background: "radial-gradient(circle, oklch(0.10 0.04 158) 0%, var(--obsidian) 80%)",
            borderRadius: "50%",
          }}
        >
          <div className="font-arabic text-2xl md:text-3xl text-gold-gradient mb-2">{wedding.arabicNames}</div>
          <div className="font-display text-3xl md:text-5xl text-gold-gradient">
            {wedding.bride} <span className="text-silver/60 mx-1">&</span> {wedding.groom}
          </div>
          <div className="mt-3 text-xs md:text-sm tracking-[0.3em] uppercase text-silver/60">
            {wedding.dateLabel}
          </div>
        </div>
        <canvas
          ref={canvasRef}
          className="relative cursor-grab active:cursor-grabbing touch-none"
          style={{ borderRadius: "50%", boxShadow: "var(--shadow-gold)" }}
        />
        <canvas
          id="scratch-particles"
          className="pointer-events-none absolute -inset-32"
        />
      </div>

      <div className="mt-8 w-64 h-[2px] bg-emerald-deep/40 overflow-hidden rounded-full">
        <div
          className="h-full bg-gold-gradient transition-all duration-200"
          style={{ width: `${Math.min(100, progress * 220)}%` }}
        />
      </div>
    </motion.div>
  );
}
