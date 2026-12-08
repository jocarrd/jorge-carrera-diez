"use client";

import { useEffect, useRef } from "react";

const ECHOES = Array.from({ length: 14 }, (_, index) => {
  const a = -Math.PI * (0.1 + ((index * 0.37) % 0.8));
  const r = 0.28 + ((index * 0.53) % 0.66);
  return { a, r, lime: index % 3 === 0 };
});

const LIME = "212, 255, 58";

function draw(canvas: HTMLCanvasElement, seconds: number) {
  const ratio = window.devicePixelRatio || 1;
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  if (canvas.width !== width * ratio || canvas.height !== height * ratio) {
    canvas.width = width * ratio;
    canvas.height = height * ratio;
  }
  const context = canvas.getContext("2d");
  if (!context) return;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  context.clearRect(0, 0, width, height);

  const wide = width >= 1024;
  const cx = wide ? width * 0.78 : width * 0.85;
  const cy = height - 1;
  const radius = Math.min(height * (wide ? 0.92 : 0.6), width * 0.9);

  const glow = context.createRadialGradient(cx, cy, 0, cx, cy, radius);
  glow.addColorStop(0, `rgba(${LIME}, 0.1)`);
  glow.addColorStop(1, `rgba(${LIME}, 0)`);
  context.fillStyle = glow;
  context.fillRect(0, 0, width, height);

  context.lineWidth = 1;
  context.strokeStyle = "rgba(255, 255, 255, 0.08)";
  for (let ring = 1; ring <= 4; ring += 1) {
    context.beginPath();
    context.arc(cx, cy, (radius * ring) / 4, Math.PI, 2 * Math.PI);
    context.stroke();
  }
  for (let spoke = 0; spoke <= 12; spoke += 1) {
    const angle = Math.PI + (spoke * Math.PI) / 12;
    context.beginPath();
    context.moveTo(cx, cy);
    context.lineTo(
      cx + Math.cos(angle) * radius,
      cy + Math.sin(angle) * radius,
    );
    context.stroke();
  }
  context.strokeStyle = "rgba(255, 255, 255, 0.28)";
  for (let degree = 0; degree <= 180; degree += 3) {
    const angle = Math.PI + (degree * Math.PI) / 180;
    const length = degree % 15 === 0 ? 12 : 5;
    context.beginPath();
    context.moveTo(
      cx + Math.cos(angle) * radius,
      cy + Math.sin(angle) * radius,
    );
    context.lineTo(
      cx + Math.cos(angle) * (radius - length),
      cy + Math.sin(angle) * (radius - length),
    );
    context.stroke();
  }

  const sweep = Math.PI + (((seconds * 36) % 180) / 180) * Math.PI;
  context.lineWidth = 4;
  for (let step = 0; step < 50; step += 1) {
    const angle = sweep - step * 0.014;
    if (angle < Math.PI) break;
    context.strokeStyle = `rgba(${LIME}, ${0.2 * (1 - step / 50) ** 2})`;
    context.beginPath();
    context.moveTo(cx, cy);
    context.lineTo(
      cx + Math.cos(angle) * radius,
      cy + Math.sin(angle) * radius,
    );
    context.stroke();
  }
  context.lineWidth = 1.5;
  context.strokeStyle = `rgba(${LIME}, 0.9)`;
  context.beginPath();
  context.moveTo(cx, cy);
  context.lineTo(cx + Math.cos(sweep) * radius, cy + Math.sin(sweep) * radius);
  context.stroke();

  for (const echo of ECHOES) {
    const x = cx + Math.cos(echo.a) * echo.r * radius;
    const y = cy + Math.sin(echo.a) * echo.r * radius;
    const behind = sweep - (echo.a + 2 * Math.PI);
    const opacity =
      behind >= 0 && behind < 1.6 ? 1 - (behind / 1.6) * 0.85 : 0.15;
    context.globalAlpha = opacity;
    context.fillStyle = echo.lime ? `rgb(${LIME})` : "#fff";
    context.beginPath();
    context.arc(x, y, echo.lime ? 3 : 2, 0, 2 * Math.PI);
    context.fill();
  }
  context.globalAlpha = 1;

  context.shadowColor = `rgb(${LIME})`;
  context.shadowBlur = 14;
  context.fillStyle = `rgb(${LIME})`;
  context.beginPath();
  context.arc(cx, cy, 4.5, 0, 2 * Math.PI);
  context.fill();
  context.shadowBlur = 0;
}

export function HeroRadar() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const node = canvas.current;
    if (!node) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let visible = false;

    const stop = () => cancelAnimationFrame(frame);
    const start = () => {
      stop();
      if (still.matches || !visible) {
        draw(node, 2.2);
        return;
      }
      frame = requestAnimationFrame(function tick(time) {
        draw(node, time / 1000);
        frame = requestAnimationFrame(tick);
      });
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    observer.observe(node);
    still.addEventListener("change", start);
    window.addEventListener("resize", start);
    return () => {
      stop();
      observer.disconnect();
      still.removeEventListener("change", start);
      window.removeEventListener("resize", start);
    };
  }, []);

  return <canvas ref={canvas} className="hero-radar" aria-hidden />;
}
