"use client";
import { useEffect, type CSSProperties } from "react";

const SEQUENCE_MS = 3500;
const STRICT_MODE_GRACE_MS = 100;

function markPlayed() {
  document.documentElement.dataset.cupPlayed = "1";
}

const ellipse = (cx: number, cy: number, rx: number, ry: number) =>
  `M${cx - rx},${cy} a${rx},${ry} 0 1,0 ${rx * 2},0 a${rx},${ry} 0 1,0 ${-rx * 2},0`;

const BODY = "M40,78 C40,116 52,144 64,151 A36,8 0 0 0 136,151 C148,144 160,116 160,78";

const SWIRL = Array.from({ length: 81 }, (_, i) => {
  const t = i / 80;
  const r = 4 + 30 * t;
  const a = t * Math.PI * 2 * 1.8;
  const x = (100 + r * Math.cos(a)).toFixed(2);
  const y = (81 + r * 0.27 * Math.sin(a)).toFixed(2);
  return `${i ? "L" : "M"}${x},${y}`;
}).join("");

const stroke = (width: number) => ({
  stroke: "currentColor",
  strokeWidth: width,
  fill: "none",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
});

const delay = (seconds: number, duration?: number): CSSProperties => ({
  animationDelay: `${seconds}s`,
  ...(duration ? { animationDuration: `${duration}s` } : {}),
});

export default function LineCup({ className }: { className?: string }) {
  useEffect(() => {
    if (document.documentElement.dataset.cupPlayed) return;
    const mountedAt = performance.now();
    const timer = window.setTimeout(markPlayed, SEQUENCE_MS);
    return () => {
      window.clearTimeout(timer);
      if (performance.now() - mountedAt > STRICT_MODE_GRACE_MS) markPlayed();
    };
  }, []);

  return (
    <svg
      viewBox="0 0 200 200"
      className={`line-cup ${className ?? ""}`}
      aria-hidden="true"
      focusable="false"
    >
      <path className="cup-line" pathLength={1} d={ellipse(100, 161, 84, 20)} {...stroke(3.2)} style={delay(0)} />
      {/* hides the saucer's back edge behind the cup */}
      <path d={`${BODY} Z`} style={{ fill: "hsl(var(--background))" }} />
      <path className="cup-line" pathLength={1} d={BODY} {...stroke(3.2)} style={delay(0.2)} />
      <path className="cup-line" pathLength={1} d="M159.4,92 C188,86 190,134 148.2,136" {...stroke(3.2)} style={delay(0.55)} />
      <path className="cup-line" pathLength={1} d={ellipse(100, 78, 60, 18)} {...stroke(3.2)} style={delay(0.45)} />
      <path className="cup-line" pathLength={1} d={ellipse(100, 81, 52, 13)} {...stroke(2)} style={delay(0.8)} />
      <path className="cup-line" pathLength={1} d={SWIRL} {...stroke(2.6)} style={delay(1.05, 1.1)} />
      <path className="cup-steam" pathLength={1} d="M86,58 C78,46 94,36 86,22" {...stroke(3.2)} style={delay(1.7)} />
      <path className="cup-steam" pathLength={1} d="M102,54 C94,42 110,32 102,16" {...stroke(3.2)} style={delay(1.85)} />
      <path className="cup-steam" pathLength={1} d="M118,58 C110,46 126,36 118,22" {...stroke(3.2)} style={delay(2)} />
    </svg>
  );
}
