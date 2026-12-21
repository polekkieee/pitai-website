"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, inView };
}

export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`${className} transition-all duration-700 ease-out motion-reduce:transition-none ${
        inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

const TYRES = [
  { corner: "FL", wear: 42, temp: 96 },
  { corner: "FR", wear: 47, temp: 99 },
  { corner: "RL", wear: 38, temp: 92 },
  { corner: "RR", wear: 44, temp: 94 },
];

export function TyreWear() {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div ref={ref} role="img" aria-label="Illustration of tyre wear per corner, front right worst at 47 percent">
      <div className="grid grid-cols-2 gap-3" aria-hidden="true">
        {TYRES.map((tyre) => (
          <div key={tyre.corner} className="rounded-lg bg-panel-2 px-3 py-2.5">
            <div className="flex items-baseline justify-between font-mono text-[11px] text-fog">
              <span>{tyre.corner}</span>
              <span>{tyre.temp}°C</span>
            </div>
            <p className="mt-0.5 font-mono text-xl font-bold tabular text-paper">
              {tyre.wear}%
            </p>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-line">
              <div
                className={`h-full rounded-full transition-all duration-1000 ease-out motion-reduce:transition-none ${
                  tyre.wear >= 45 ? "bg-amber-flag" : "bg-teal-glow"
                }`}
                style={{ width: inView ? `${tyre.wear}%` : "0%" }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function GapChart() {
  const { ref, inView } = useInView<HTMLDivElement>();
  // Gap to the car ahead closing over a stint, then the undercut window.
  const points = "0,58 40,54 80,57 120,48 160,44 200,38 240,34 280,26 320,20";
  return (
    <div ref={ref} role="img" aria-label="Illustration of the gap to the car ahead closing into the undercut window">
      <svg viewBox="0 0 320 72" className="w-full" aria-hidden="true">
        <line x1="0" y1="24" x2="320" y2="24" stroke="#fbbf24" strokeDasharray="4 4" strokeWidth="1" opacity="0.7" />
        <text x="4" y="16" fill="#fbbf24" fontSize="9" fontFamily="monospace">
          UNDERCUT WINDOW
        </text>
        <polyline
          points={points}
          fill="none"
          stroke="#2dd4bf"
          strokeWidth="2.5"
          strokeLinejoin="round"
          strokeDasharray="420"
          strokeDashoffset={inView ? 0 : 420}
          className="transition-all duration-[1600ms] ease-out motion-reduce:transition-none"
        />
        <circle cx="320" cy="20" r="3.5" fill="#2dd4bf" opacity={inView ? 1 : 0} className="transition-opacity delay-1000 duration-500" />
      </svg>
      <div className="flex justify-between font-mono text-[11px] text-fog" aria-hidden="true">
        <span>GAP AHEAD</span>
        <span className="text-paper tabular">3.8s → 1.9s</span>
      </div>
    </div>
  );
}

export function CircuitLine() {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none select-none">
      <svg viewBox="0 0 900 220" className="w-full opacity-70">
        <path
          d="M60 170 C60 90 150 60 240 78 C320 94 340 150 430 148 C510 146 520 70 610 58 C700 46 760 90 820 84 C870 79 880 130 845 158 C805 190 700 178 620 186 C520 196 430 205 330 196 C220 186 60 230 60 170 Z"
          fill="none"
          stroke="#22303a"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          d="M60 170 C60 90 150 60 240 78 C320 94 340 150 430 148 C510 146 520 70 610 58 C700 46 760 90 820 84 C870 79 880 130 845 158 C805 190 700 178 620 186 C520 196 430 205 330 196 C220 186 60 230 60 170 Z"
          fill="none"
          stroke="#2dd4bf"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="2400"
          strokeDashoffset={inView ? 0 : 2400}
          className="transition-all duration-[2600ms] ease-in-out motion-reduce:transition-none"
        />
        <circle cx="60" cy="170" r="5" fill="#eef4f7" />
      </svg>
    </div>
  );
}
