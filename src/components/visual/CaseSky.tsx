import type { CSSProperties } from "react";

const STARS = Array.from({ length: 70 }, (_, index) => ({
  x: (index * 137.5) % 1440,
  y: (index * 89.3 + (index % 7) * 41) % 720,
  r: index % 9 === 0 ? 1.3 : index % 3 === 0 ? 0.9 : 0.6,
  o: 0.12 + ((index * 53) % 36) / 100,
}));

export function CaseSky({ tint }: { tint: string }) {
  return (
    <>
      <div
        className="case-sky-glow"
        style={{ "--case-tint": tint } as CSSProperties}
      />
      <StarField className="case-sky-stars" />
    </>
  );
}

export function StarField({ className }: { className: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1440 720"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
      focusable="false"
    >
      {STARS.map((star) => (
        <circle
          key={`${star.x}-${star.y}`}
          cx={star.x}
          cy={star.y}
          r={star.r}
          fill="#fff"
          opacity={star.o}
        />
      ))}
    </svg>
  );
}
