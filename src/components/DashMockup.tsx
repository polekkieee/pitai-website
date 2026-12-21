"use client";

import { useEffect, useState } from "react";

/**
 * A built-in mockup of the PitAI dash: verdict, relative, tyres, fuel.
 * Values tick gently so it feels live; static under reduced motion.
 */
export default function DashMockup() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setTick((t) => t + 1), 900);
    return () => window.clearInterval(id);
  }, []);

  const gapAhead = (1.24 + Math.sin(tick / 3) * 0.09).toFixed(3);
  const gapBehind = (2.87 + Math.cos(tick / 4) * 0.11).toFixed(3);
  const ers = 62 + Math.round(Math.sin(tick / 5) * 7);

  const tyres = [
    { wear: 18, temp: 96 },
    { wear: 21, temp: 99 },
    { wear: 15, temp: 91 },
    { wear: 17, temp: 93 },
  ];

  return (
    <figure className="rise">
      <div
        aria-hidden="true"
        className="relative overflow-hidden rounded-2xl border border-line bg-panel shadow-[0_30px_80px_-20px_rgba(45,212,191,0.25)]"
      >
        {/* alert side lines, like the real dash */}
        <div className="absolute inset-y-0 left-0 w-1 bg-teal-glow/80" />
        <div className="absolute inset-y-0 right-0 w-1 bg-teal-glow/80" />

        <div className="flex items-center justify-between border-b border-line px-4 py-2.5 font-mono text-[11px] tracking-widest text-fog sm:px-5">
          <span className="flex items-center gap-2 text-green-flag">
            <span className="live-dot inline-block h-2 w-2 rounded-full bg-green-flag" />
            LIVE
          </span>
          <span className="tabular">LAP 14/27</span>
          <span className="hidden sm:inline">RAIN 22% · 10 MIN</span>
          <span>SETTINGS</span>
        </div>

        <div className="grid grid-cols-5 gap-px bg-line">
          {/* relative */}
          <div className="col-span-2 bg-panel p-4 sm:p-5">
            <p className="font-mono text-[11px] tracking-widest text-fog">
              P6 · HARD · 9 LAPS
            </p>
            <p className="tabular mt-3 font-mono text-4xl font-bold sm:text-5xl">
              P7
            </p>
            <p className="tabular mt-3 font-mono text-sm text-fog">
              +{gapAhead}
            </p>
            <p className="font-mono text-[11px] tracking-widest text-fog">
              P8 · MEDIUM · 3 LAPS
            </p>
            <p className="tabular mt-1 font-mono text-sm text-fog">
              −{gapBehind}
            </p>
          </div>

          {/* verdict */}
          <div className="col-span-3 bg-panel p-4 sm:p-5">
            <p className="font-mono text-[11px] tracking-widest text-teal-glow">
              ENGINEER
            </p>
            <p className="mt-2 text-2xl font-extrabold leading-tight tracking-tight sm:text-4xl">
              BOX LAP 18
            </p>
            <p className="mt-1 font-mono text-xs text-fog sm:text-sm">
              → MEDIUM · 9 LAPS TO GO
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-fog">
              Tyres fade after lap 17. Rejoin in clean air, undercut P6 if
              he stays out.
            </p>
            <span className="mt-4 inline-block rounded-md bg-teal-glow px-4 py-2 font-mono text-xs font-bold tracking-widest text-ink">
              REFRESH PLAN
            </span>
          </div>

          {/* tyres */}
          <div className="col-span-3 bg-panel p-4 sm:p-5">
            <div className="grid grid-cols-2 gap-2">
              {tyres.map((tyre, i) => (
                <div
                  key={i}
                  className={`rounded-lg border bg-panel-2 px-3 py-2 text-center ${
                    tyre.wear === 21
                      ? "border-amber-flag/70"
                      : "border-line"
                  }`}
                >
                  <p className="tabular font-mono text-2xl font-bold">
                    {tyre.wear}%
                  </p>
                  <p className="tabular font-mono text-[11px] text-fog">
                    {tyre.temp}°C
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* fuel + ERS */}
          <div className="col-span-2 flex flex-col justify-between bg-panel p-4 sm:p-5">
            <div>
              <p className="tabular font-mono text-3xl font-bold sm:text-4xl">
                +1.8
              </p>
              <p className="font-mono text-[11px] tracking-widest text-fog">
                FUEL · LAPS
              </p>
            </div>
            <div className="mt-4">
              <div
                className="h-2.5 overflow-hidden rounded-full bg-panel-2"
                role="presentation"
              >
                <div
                  className="h-full rounded-full bg-teal-glow transition-[width] duration-700"
                  style={{ width: `${ers}%` }}
                />
              </div>
              <p className="tabular mt-1.5 font-mono text-[11px] text-fog">
                ERS {ers}%
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-px border-t border-line bg-line font-mono text-[11px] font-bold tracking-widest sm:text-xs">
          {["REJOIN?", "CROSSOVER?", "DAMAGE?", "WEATHER?"].map((label) => (
            <span
              key={label}
              className="bg-panel px-2 py-3 text-center text-fog"
            >
              {label}
            </span>
          ))}
        </div>
      </div>
      <figcaption className="sr-only">
        Mockup of the PitAI dashboard: an engineer verdict to box on lap 18
        for medium tyres, the cars ahead and behind, tyre wear and
        temperature per corner, fuel margin and ERS level.
      </figcaption>
    </figure>
  );
}
