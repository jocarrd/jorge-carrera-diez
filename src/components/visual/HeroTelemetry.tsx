const WIDTH = 1440;
const HEIGHT = 300;
const BASE = 296;

const POINTS = Array.from({ length: 61 }, (_, index) => {
  const t = index / 60;
  const x = 40 + index * 22.3;
  const trend = Math.pow(t, 2.3) * 210;
  const noise =
    Math.sin(index * 1.7) * 6 * (1 - t) + Math.sin(index * 0.55) * 5;
  return [Math.round(x * 10) / 10, Math.round((276 - trend + noise) * 10) / 10];
});

const LINE = `M${POINTS.map((point) => point.join(" ")).join(" L")}`;
const LAST = POINTS[POINTS.length - 1];
const AREA = `${LINE} L${LAST[0]} ${BASE} L${POINTS[0][0]} ${BASE}Z`;
const SAMPLES = POINTS.filter((_, index) => index > 20 && index % 6 === 0);
const GRID = Array.from({ length: 18 }, (_, index) => 80 * (index + 1));

export function HeroTelemetry() {
  return (
    <svg
      className="hero-telemetry"
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="xMaxYMax slice"
      aria-hidden
      focusable="false"
    >
      <defs>
        <linearGradient id="hero-telemetry-line" x1="0" x2="1">
          <stop offset="0" stopColor="#d4ff3a" stopOpacity="0" />
          <stop offset="0.45" stopColor="#d4ff3a" stopOpacity="0.55" />
          <stop offset="1" stopColor="#d4ff3a" />
        </linearGradient>
        <linearGradient id="hero-telemetry-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d4ff3a" stopOpacity="0.16" />
          <stop offset="1" stopColor="#d4ff3a" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g className="hero-telemetry-grid">
        {GRID.map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2={BASE} />
        ))}
      </g>
      <path className="hero-telemetry-area" d={AREA} />
      <path className="hero-telemetry-glow" d={LINE} pathLength={1} />
      <path className="hero-telemetry-line" d={LINE} pathLength={1} />
      <g className="hero-telemetry-late">
        {SAMPLES.map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="3" />
        ))}
        <line
          className="hero-telemetry-drop"
          x1={LAST[0]}
          y1={LAST[1]}
          x2={LAST[0]}
          y2={BASE}
        />
        <circle
          className="hero-telemetry-pulse"
          cx={LAST[0]}
          cy={LAST[1]}
          r="16"
        />
        <circle
          className="hero-telemetry-live"
          cx={LAST[0]}
          cy={LAST[1]}
          r="5"
        />
      </g>
    </svg>
  );
}
