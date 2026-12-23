import * as React from "react";

const WAVE = "M0 40 C 120 10, 240 10, 360 40 S 600 70, 720 40 S 960 10, 1080 40 S 1320 70, 1440 40 V 120 H 0 Z";

function WaveLayer({ className, fill, opacity = 1 }: { className: string; fill: string; opacity?: number }) {
  return (
    <div className={`absolute inset-x-0 bottom-0 w-[200%] ${className}`} style={{ opacity }}>
      <svg viewBox="0 0 2880 120" preserveAspectRatio="none" className="block h-full w-full" aria-hidden="true">
        <path d={WAVE} fill={fill} />
        <path d={WAVE} fill={fill} transform="translate(1440 0)" />
      </svg>
    </div>
  );
}

function Fish({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 64 24" className={className} style={style} aria-hidden="true">
      <path d="M2 12 C 14 1, 34 1, 46 12 C 34 23, 14 23, 2 12 Z" fill="currentColor" />
      <path d="M44 12 L 62 3 L 57 12 L 62 21 Z" fill="currentColor" />
    </svg>
  );
}

const BUBBLES = [
  { left: "8%", size: 6, delay: 0, duration: 15 },
  { left: "17%", size: 10, delay: 4, duration: 19 },
  { left: "29%", size: 5, delay: 9, duration: 13 },
  { left: "44%", size: 8, delay: 2, duration: 17 },
  { left: "58%", size: 4, delay: 7, duration: 12 },
  { left: "66%", size: 9, delay: 11, duration: 21 },
  { left: "78%", size: 6, delay: 5, duration: 16 },
  { left: "91%", size: 11, delay: 1, duration: 22 },
];

/** Underwater light, rising bubbles, passing fish and layered waves that drift with the scroll. */
export default function OceanBackdrop() {
  const waves = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, window.innerHeight);
        waves.current?.style.setProperty("--scroll", String(y));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#fde4dc_0%,#f8bfb1_45%,#f2917f_100%)]" />
      {/* Caustic light from the surface */}
      <div className="absolute inset-0 opacity-70 mix-blend-soft-light bg-[radial-gradient(60%_40%_at_20%_0%,#ffffff_0%,transparent_70%),radial-gradient(40%_30%_at_80%_10%,#d9eff6_0%,transparent_70%)]" />
      <div className="absolute -left-1/4 top-0 h-[70%] w-[60%] rotate-12 bg-[linear-gradient(180deg,rgba(255,255,255,0.45),transparent)] blur-3xl" />
      <div className="absolute right-[-10%] top-[-10%] h-[60%] w-[40%] -rotate-12 bg-[linear-gradient(180deg,rgba(217,239,246,0.7),transparent)] blur-3xl" />

      {BUBBLES.map((bubble, index) => (
        <span
          key={index}
          className="absolute bottom-[-20px] animate-rise rounded-full border border-white/70 bg-white/25"
          style={{ left: bubble.left, width: bubble.size, height: bubble.size, animationDelay: `${bubble.delay}s`, animationDuration: `${bubble.duration}s` }}
        />
      ))}

      <Fish className="absolute top-[28%] w-14 animate-swim text-white/35" style={{ animationDelay: "3s" }} />
      <Fish className="absolute top-[62%] w-9 animate-swim text-sea-deep/60" style={{ animationDelay: "14s", animationDuration: "40s" }} />
      <Fish className="absolute top-[44%] w-6 animate-swim text-white/40" style={{ animationDelay: "22s", animationDuration: "28s" }} />

      <div
        ref={waves}
        className="absolute inset-x-0 bottom-0 h-40 sm:h-48 [--scroll:0]"
        style={{ transform: "translateY(calc(var(--scroll) * -0.12px))" }}
      >
        <WaveLayer className="h-full animate-wave-c" fill="#d9eff6" opacity={0.55} />
        <WaveLayer className="h-[78%] animate-wave-b" fill="#ffffff" opacity={0.45} />
        <WaveLayer className="h-[52%] animate-wave-a" fill="#fffaf7" />
      </div>
    </div>
  );
}
