"use client";

import Link from "next/link";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react";
import type { SkyKind } from "@/types/content";

export type ServiceCardItem = {
  title: string;
  text: string;
  example: string;
  href: string;
  sky: SkyKind;
};

const TINTS: Record<SkyKind, string> = {
  growth: "#3b7bff",
  trails: "#19b3a6",
  signals: "#d4ff3a",
  radar: "#f0a02c",
};

const SEEDS: Record<SkyKind, number> = {
  growth: 104729,
  trails: 112648,
  signals: 120567,
  radar: 128486,
};

function random(seed: number) {
  let state = seed;
  return () => {
    state = (state * 9301 + 49297) % 233280;
    return state / 233280;
  };
}

type Star = { x: number; y: number; r: number; o: number; twinkle: boolean };

function starLayer(seed: number, count: number, near: boolean): Star[] {
  const next = random(seed + (near ? 7 : 0));
  return Array.from({ length: count }, () => ({
    x: round(next() * 420 - 10),
    y: round(next() * (near ? 130 : 150)),
    r: round(near ? 0.9 + next() * 0.7 : 0.45 + next() * 0.35, 2),
    o: round(near ? 0.5 + next() * 0.5 : 0.18 + next() * 0.4, 2),
    twinkle: next() < (near ? 0.5 : 0.2),
  }));
}

function round(value: number, digits = 1) {
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
}

const SKIES = Object.fromEntries(
  (Object.keys(SEEDS) as SkyKind[]).map((kind) => [
    kind,
    {
      far: starLayer(SEEDS[kind], 60, false),
      near: starLayer(SEEDS[kind], 12, true),
    },
  ]),
) as Record<SkyKind, { far: Star[]; near: Star[] }>;

const GROWTH_PATH = "M30 146 C 120 144, 190 140, 240 118 S 330 52, 372 40";
const GROWTH_SAMPLES = [
  [80, 145],
  [130, 143.5],
  [180, 140],
  [226, 127],
  [262, 101],
  [296, 74],
  [334, 52],
];
const GROWTH_TICKS = Array.from({ length: 15 }, (_, index) => 30 + index * 25);

const POLE = { x: 352, y: 14 };
const STAR_TRAILS = (() => {
  const next = random(11);
  return Array.from({ length: 26 }, (_, index) => {
    const radius = 26 + index * 13 + next() * 8;
    const start = 95 + next() * 60;
    const end = start + 10 + next() * 34;
    const at = (degrees: number) => {
      const radians = (degrees * Math.PI) / 180;
      return `${round(POLE.x + radius * Math.cos(radians))} ${round(POLE.y + radius * Math.sin(radians))}`;
    };
    return {
      d: `M${at(start)} A${round(radius)} ${round(radius)} 0 0 1 ${at(end)}`,
      tinted: next() < 0.25,
      opacity: round(0.18 + next() * 0.5, 2),
      width: round(0.7 + next() * 0.6, 2),
    };
  });
})();

const RADAR_CENTER = { x: 200, y: 156 };
const RADAR_ECHOES = [
  [118, 104],
  [262, 84],
  [200, 48],
  [318, 128],
  [86, 136],
  [150, 70],
  [290, 120],
].map(([x, y]) => ({
  x,
  y,
  angle: (Math.atan2(x - RADAR_CENTER.x, RADAR_CENTER.y - y) * 180) / Math.PI,
}));
const RADAR_BEAM = Array.from({ length: 60 }, (_, index) => ({
  angle: -index * 0.6,
  opacity: round(0.22 * (1 - index / 60) ** 2.2, 3),
}));

function wavePath(phase: number, offset: number) {
  let d = "";
  for (let x = -4; x <= 404; x += 4) {
    const converge = Math.max(0, 1 - x / 300);
    const y = 92 + Math.sin(x / 34 + phase) * 18 + offset * converge;
    d += `${x === -4 ? "M" : "L"}${x} ${y.toFixed(2)}`;
  }
  return d;
}

function mergedPath(phase: number) {
  let d = "";
  for (let x = 250; x <= 404; x += 4) {
    d += `${x === 250 ? "M" : "L"}${x} ${(92 + Math.sin(x / 34 + phase) * 18).toFixed(2)}`;
  }
  return d;
}

function prefersStillness() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function useAnimationFrame(
  active: boolean,
  draw: (seconds: number) => void,
  stillFrame: number,
) {
  const drawRef = useRef(draw);
  drawRef.current = draw;

  useEffect(() => {
    if (prefersStillness()) {
      drawRef.current(stillFrame);
      return;
    }
    if (!active) return;
    let frame = requestAnimationFrame(function tick(time) {
      drawRef.current(time / 1000);
      frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [active, stillFrame]);
}

function StarLayers({ kind }: { kind: SkyKind }) {
  const { far, near } = SKIES[kind];
  const renderStar = (star: Star, index: number) => (
    <circle
      key={index}
      className={star.twinkle ? "sky-star sky-twinkle" : "sky-star"}
      cx={star.x}
      cy={star.y}
      r={star.r}
      opacity={star.o}
      style={{ animationDelay: `${(index % 7) * 0.45}s` }}
    />
  );
  return (
    <>
      <g className="sky-far">{far.map(renderStar)}</g>
      <g className="sky-near">
        {near.map(renderStar)}
        <line
          className="sky-shooting"
          x1="330"
          y1="22"
          x2="362"
          y2="8"
          style={{ animationDelay: `${2 + (SEEDS[kind] % 5)}s` }}
        />
      </g>
    </>
  );
}

function GrowthArt({ gradientId }: { gradientId: string }) {
  return (
    <g className="sky-art">
      <defs>
        <linearGradient id={gradientId} x1="0" x2="1">
          <stop offset="0" stopColor={TINTS.growth} stopOpacity="0" />
          <stop offset="1" stopColor={TINTS.growth} />
        </linearGradient>
      </defs>
      <line className="sky-horizon" x1="0" y1="150" x2="400" y2="150" />
      {GROWTH_TICKS.map((x) => (
        <line
          key={x}
          className="sky-tick"
          x1={x}
          y1="150"
          x2={x}
          y2={x % 100 === 5 ? 144 : 147}
        />
      ))}
      <path className="sky-guide" d={GROWTH_PATH} />
      <path
        className="sky-draw sky-trail"
        pathLength={1}
        stroke={`url(#${gradientId})`}
        d={GROWTH_PATH}
      />
      <g className="sky-late">
        {GROWTH_SAMPLES.map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="1.8" fill={TINTS.growth} />
        ))}
        <circle className="sky-halo" cx="372" cy="40" r="10" />
      </g>
      <circle className="sky-core" cx="372" cy="40" r="3" />
    </g>
  );
}

function TrailsArt() {
  return (
    <g className="sky-art">
      {STAR_TRAILS.map((trail, index) => (
        <path
          key={index}
          className="sky-draw"
          pathLength={1}
          d={trail.d}
          fill="none"
          stroke={trail.tinted ? TINTS.trails : "#fff"}
          strokeOpacity={trail.opacity}
          strokeWidth={trail.width}
          strokeLinecap="round"
          style={{ transitionDelay: `${index * 40}ms` }}
        />
      ))}
      <circle className="sky-core" cx={POLE.x} cy={POLE.y} r="2.2" />
    </g>
  );
}

function SignalsArt({ active }: { active: boolean }) {
  const first = useRef<SVGPathElement>(null);
  const second = useRef<SVGPathElement>(null);
  const merged = useRef<SVGPathElement>(null);

  useAnimationFrame(
    active,
    (seconds) => {
      const phase = seconds * 1.4;
      first.current?.setAttribute("d", wavePath(phase, -16));
      second.current?.setAttribute("d", wavePath(phase, 16));
      merged.current?.setAttribute("d", mergedPath(phase));
    },
    2.6,
  );

  return (
    <g className="sky-art">
      <path ref={first} className="sky-wave" d={wavePath(0, -16)} />
      <path
        ref={second}
        className="sky-wave sky-wave--white"
        d={wavePath(0, 16)}
      />
      <path ref={merged} className="sky-wave-merged" d={mergedPath(0)} />
    </g>
  );
}

function RadarArt({ active }: { active: boolean }) {
  const beam = useRef<SVGGElement>(null);
  const echoes = useRef<(SVGCircleElement | null)[]>([]);

  useAnimationFrame(
    active,
    (seconds) => {
      const angle = ((seconds * 60) % 360) - 180;
      beam.current?.setAttribute(
        "transform",
        `rotate(${angle.toFixed(2)} ${RADAR_CENTER.x} ${RADAR_CENTER.y})`,
      );
      RADAR_ECHOES.forEach((echo, index) => {
        const behind = (((angle - echo.angle) % 360) + 360) % 360;
        const opacity = behind < 120 ? 1 - (behind / 120) * 0.88 : 0.12;
        echoes.current[index]?.setAttribute("opacity", opacity.toFixed(2));
      });
    },
    3.5,
  );

  return (
    <g className="sky-art">
      <line className="sky-horizon" x1="0" y1="156" x2="400" y2="156" />
      <g
        ref={beam}
        transform={`rotate(-180 ${RADAR_CENTER.x} ${RADAR_CENTER.y})`}
      >
        {RADAR_BEAM.map((ray) => (
          <line
            key={ray.angle}
            x1={RADAR_CENTER.x}
            y1={RADAR_CENTER.y}
            x2={RADAR_CENTER.x}
            y2="6"
            stroke={TINTS.radar}
            strokeOpacity={ray.opacity}
            strokeWidth="3"
            transform={`rotate(${ray.angle} ${RADAR_CENTER.x} ${RADAR_CENTER.y})`}
          />
        ))}
        <line
          x1={RADAR_CENTER.x}
          y1={RADAR_CENTER.y}
          x2={RADAR_CENTER.x}
          y2="6"
          stroke={TINTS.radar}
          strokeOpacity="0.9"
          strokeWidth="1.2"
        />
      </g>
      {RADAR_ECHOES.map((echo, index) => (
        <circle
          key={`${echo.x}-${echo.y}`}
          ref={(node) => {
            echoes.current[index] = node;
          }}
          cx={echo.x}
          cy={echo.y}
          r="2"
          fill="#fff"
          opacity="0.12"
        />
      ))}
      <circle
        className="sky-dot"
        cx={RADAR_CENTER.x}
        cy={RADAR_CENTER.y}
        r="3.5"
      />
    </g>
  );
}

function ServiceCard({ item }: { item: ServiceCardItem }) {
  const card = useRef<HTMLLIElement>(null);
  const gradientId = `growth-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const [armed, setArmed] = useState(false);
  const [seen, setSeen] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = card.current;
    if (!node) return;
    setArmed(true);
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (entry.intersectionRatio >= 0.35) setSeen(true);
      },
      { threshold: [0, 0.35] },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const onPointerMove = (event: PointerEvent<HTMLLIElement>) => {
    const node = card.current;
    if (!node || event.pointerType !== "mouse" || prefersStillness()) return;
    const box = node.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    node.style.setProperty("--rx", `${((0.5 - y) * 3.5).toFixed(2)}deg`);
    node.style.setProperty("--ry", `${((x - 0.5) * 4.5).toFixed(2)}deg`);
    node.style.setProperty("--mx", `${(x * 100).toFixed(0)}%`);
    node.style.setProperty("--my", `${(y * 100).toFixed(0)}%`);
    node.style.setProperty("--px", ((x - 0.5) * 2).toFixed(3));
    node.style.setProperty("--py", ((y - 0.5) * 2).toFixed(3));
  };

  const onPointerLeave = () => {
    const node = card.current;
    if (!node) return;
    for (const property of ["--rx", "--ry"])
      node.style.setProperty(property, "0deg");
    for (const property of ["--px", "--py"])
      node.style.setProperty(property, "0");
  };

  return (
    <li
      ref={card}
      className="sky-card"
      data-armed={armed || undefined}
      data-seen={seen || undefined}
      style={{ "--tint": TINTS[item.sky] } as CSSProperties}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <div className="sky-card-sky">
        <svg
          viewBox="0 0 400 184"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden
          focusable="false"
        >
          <StarLayers kind={item.sky} />
          {item.sky === "growth" && <GrowthArt gradientId={gradientId} />}
          {item.sky === "trails" && <TrailsArt />}
          {item.sky === "signals" && <SignalsArt active={visible} />}
          {item.sky === "radar" && <RadarArt active={visible} />}
        </svg>
        <span aria-hidden className="sky-card-reticle" />
      </div>
      <div className="sky-card-body">
        <h3 className="sky-card-title">{item.title}</h3>
        <p className="sky-card-text">{item.text}</p>
        <p className="sky-card-case">
          <Link href={item.href}>
            <span className="sky-card-link">{item.example}</span>
            <span aria-hidden className="sky-card-arrow">
              <svg viewBox="0 0 16 16" focusable="false">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </span>
          </Link>
        </p>
      </div>
      <span aria-hidden className="sky-card-sheen" />
    </li>
  );
}

export function ServiceCards({ items }: { items: ServiceCardItem[] }) {
  return (
    <ul className="sky-cards">
      {items.map((item) => (
        <ServiceCard key={item.title} item={item} />
      ))}
    </ul>
  );
}
