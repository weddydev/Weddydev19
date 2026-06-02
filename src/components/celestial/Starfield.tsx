import { useMemo } from "react";

export function Starfield({ density = 80, className = "" }: { density?: number; className?: string }) {
  const stars = useMemo(
    () =>
      Array.from({ length: density }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 2 + 0.5,
        delay: Math.random() * 4,
        duration: 2 + Math.random() * 4,
      })),
    [density],
  );
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {stars.map((s) => (
        <span
          key={s.id}
          className="absolute rounded-full bg-glow animate-twinkle"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
            boxShadow: "0 0 6px var(--glow)",
          }}
        />
      ))}
    </div>
  );
}

export function GoldenParticles({ count = 30 }: { count?: number }) {
  const dust = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        delay: Math.random() * 10,
        duration: 10 + Math.random() * 14,
        size: Math.random() * 3 + 1,
      })),
    [count],
  );
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {dust.map((d) => (
        <span
          key={d.id}
          className="absolute bottom-0 rounded-full"
          style={{
            left: `${d.x}%`,
            width: d.size,
            height: d.size,
            background: "var(--gold)",
            boxShadow: "0 0 8px var(--gold)",
            animation: `float-up ${d.duration}s linear ${d.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
