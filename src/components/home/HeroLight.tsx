const RIBBONS = [
  "M-40 170C150 200 200 360 252 410",
  "M-40 640C140 600 200 470 252 410",
  "M1040 140C850 190 800 350 748 410",
  "M1040 660C870 620 800 480 748 410",
];

export function HeroLight() {
  return (
    <svg
      viewBox="0 0 1000 700"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
      className="hero-light"
      fill="none"
    >
      <defs>
        <filter id="hero-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <radialGradient id="hero-halo">
          <stop offset="0" stopColor="#fff" stopOpacity="0.16" />
          <stop offset="0.6" stopColor="#fff" stopOpacity="0.04" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="hero-flare">
          <stop offset="0" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="0.25" stopColor="#fff" stopOpacity="0.2" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="500" cy="410" r="320" fill="url(#hero-halo)" />

      {RIBBONS.map((d, index) => (
        <g
          key={d}
          className="hero-light-ribbon"
          data-side={index < 2 ? "left" : "right"}
          style={{ animationDelay: `${index * 120}ms` }}
        >
          <path d={d} stroke="#fff" strokeOpacity="0.05" strokeWidth="10" />
          <path
            d={d}
            stroke="#fff"
            strokeOpacity="0.32"
            strokeWidth="1"
            filter="url(#hero-glow)"
          />
        </g>
      ))}

      <circle
        cx="500"
        cy="410"
        r="248"
        stroke="#fff"
        strokeOpacity="0.06"
        strokeWidth="14"
      />
      <circle
        cx="500"
        cy="410"
        r="248"
        stroke="#fff"
        strokeOpacity="0.42"
        strokeWidth="1.4"
        filter="url(#hero-glow)"
      />

      <circle cx="748" cy="410" r="50" fill="url(#hero-flare)" opacity="0.8" />
      <circle cx="252" cy="410" r="34" fill="url(#hero-flare)" opacity="0.5" />
    </svg>
  );
}
