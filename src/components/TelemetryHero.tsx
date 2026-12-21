"use client";

import { useEffect, useRef, useState } from "react";

const CALLS = [
  "BOX LAP 18 — UNDERCUT WINDOW OPEN",
  "RUN OK — 38S SLACK, BOX NOW",
  "SAFETY CAR — FREE STOP, BOX BOX",
  "TOO TIGHT — COOL LAP, PUSH NEXT",
  "RAIN IN 6 MIN — INTERS READY",
  "GAP BEHIND 2.4 — PENALTY COVERED",
];

// Deterministic pseudo-telemetry: a lap-shaped speed trace built from
// layered sines, throttle/brake derived from its slope. No data claims —
// it's a visual, labelled as such for screen readers.
function speedAt(t: number): number {
  const lap =
    0.55 +
    0.32 * Math.sin(t * 0.9) +
    0.18 * Math.sin(t * 2.3 + 1.2) +
    0.08 * Math.sin(t * 5.1 + 0.4);
  return Math.min(1, Math.max(0.08, lap));
}

export default function TelemetryHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [callIndex, setCallIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(-1);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setCallIndex((i) => {
        setPrevIndex(i);
        return (i + 1) % CALLS.length;
      });
    }, 3400);
    return () => window.clearInterval(id);
  }, [reduced]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let visible = true;
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now: number) => {
      if (!width || !height) return;
      const t = reduced ? 4 : now / 1400;
      ctx.clearRect(0, 0, width, height);

      // Grid
      ctx.strokeStyle = "rgba(34,48,58,0.55)";
      ctx.lineWidth = 1;
      for (let x = 0; x < width; x += 56) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += 44) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      const span = 7; // seconds of trace across the width
      const trace = (
        value: (s: number) => number,
        color: string,
        lineWidth: number,
        glow: boolean,
      ) => {
        ctx.beginPath();
        for (let x = 0; x <= width; x += 3) {
          const s = t - span + (x / width) * span;
          const y = height - 18 - value(s) * (height - 52);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = color;
        ctx.lineWidth = lineWidth;
        ctx.shadowColor = glow ? color : "transparent";
        ctx.shadowBlur = glow ? 10 : 0;
        ctx.stroke();
        ctx.shadowBlur = 0;
      };

      trace(
        (s) => Math.max(0, Math.min(1, (speedAt(s + 0.12) - speedAt(s)) * -6)),
        "rgba(248,113,113,0.85)",
        1.6,
        false,
      ); // brake
      trace(
        (s) => Math.max(0, Math.min(1, (speedAt(s + 0.12) - speedAt(s)) * 6 + 0.25)),
        "rgba(74,222,128,0.7)",
        1.6,
        false,
      ); // throttle
      trace(speedAt, "#2dd4bf", 2.6, true); // speed

      // Playhead dot on the speed trace
      const headY = height - 18 - speedAt(t) * (height - 52);
      ctx.beginPath();
      ctx.arc(width - 2, headY, 4, 0, Math.PI * 2);
      ctx.fillStyle = "#2dd4bf";
      ctx.fill();
    };

    const loop = (now: number) => {
      draw(now);
      if (!reduced && visible && !document.hidden) {
        raf = requestAnimationFrame(loop);
      }
    };

    resize();
    draw(performance.now());
    if (!reduced) raf = requestAnimationFrame(loop);

    const ro = new ResizeObserver(() => {
      resize();
      draw(performance.now());
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !reduced) {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(loop);
      }
    });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [reduced]);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-line bg-panel">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5 font-mono text-[11px] tracking-widest text-fog">
        <span className="flex items-center gap-2">
          <span className="live-dot inline-block h-2 w-2 rounded-full bg-teal-glow" aria-hidden="true" />
          TELEMETRY · LIVE FEED
        </span>
        <span aria-hidden="true">
          <span className="text-teal-glow">SPEED</span>{" "}
          <span className="text-green-flag">THROTTLE</span>{" "}
          <span className="text-red-flag">BRAKE</span>
        </span>
      </div>
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Animated illustration of speed, throttle and brake telemetry traces"
        className="block h-56 w-full sm:h-72"
      />
      <div className="border-t border-line px-4 py-3">
        <p className="font-mono text-[11px] tracking-widest text-fog">ENGINEER</p>
        <div className="relative mt-1 h-7 overflow-hidden" aria-hidden="true">
          {CALLS.map((call, i) => {
            // Sequential fade: the outgoing call leaves first, the
            // incoming one waits, so two calls never overlap unreadably.
            const state =
              i === callIndex
                ? "translate-y-0 opacity-100 transition-all delay-200 duration-300"
                : i === prevIndex
                  ? "-translate-y-2 opacity-0 transition-all duration-150"
                  : "translate-y-3 opacity-0";
            return (
              <p
                key={call}
                className={`absolute inset-0 font-mono text-base font-bold tracking-wide text-paper sm:text-lg ${state}`}
              >
                <span className="mr-2 text-teal-glow">▸</span>
                {call}
              </p>
            );
          })}
        </div>
        <p className="sr-only">
          Example engineer calls: {CALLS.join("; ")}.
        </p>
      </div>
    </div>
  );
}
