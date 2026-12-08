const RINGS = [190, 300, 430];

const DOTS = [
  { ring: 300, angle: 205, size: 7, accent: true },
  { ring: 430, angle: 168, size: 4.5, accent: false },
  { ring: 190, angle: 236, size: 3.5, accent: false },
];

function point(ring: number, angle: number) {
  const radians = (angle * Math.PI) / 180;
  return {
    x: 500 + ring * Math.cos(radians),
    y: 500 + ring * Math.sin(radians),
  };
}

export function OrbitLines({ side = "right" }: { side?: "left" | "right" }) {
  return (
    <svg
      className={`orbit-lines orbit-lines--${side}`}
      viewBox="0 0 1000 1000"
      aria-hidden
      focusable="false"
    >
      {RINGS.map((ring) => (
        <circle
          key={ring}
          cx="500"
          cy="500"
          r={ring}
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      ))}
      <g className="orbit-lines-dots">
        {DOTS.map((dot) => {
          const { x, y } = point(dot.ring, dot.angle);
          return (
            <circle
              key={dot.ring}
              cx={x}
              cy={y}
              r={dot.size}
              className={dot.accent ? "orbit-lines-accent" : undefined}
              fill="currentColor"
            />
          );
        })}
      </g>
    </svg>
  );
}
