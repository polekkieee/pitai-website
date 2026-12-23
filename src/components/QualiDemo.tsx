"use client";

import { useMemo, useRef, useState } from "react";
import { trackEvent } from "@/lib/umami";

// Simplified demo of the real quali run-timing calculator, with assumed
// constants. The app measures these per circuit from your own stops.
const REST_OF_IN_LAP = 45; // s, from where you are to pit entry
const GARAGE = 8; // s, tyres + fuel, menu time
const OUT_LAP = 95; // s
const MARGIN = 10; // s safety margin
const COOL_LAP = 100; // s, alternative: cool the tyres, then push

export default function QualiDemo() {
  const [timeToFlag, setTimeToFlag] = useState(300);
  const [pitLane, setPitLane] = useState(22);
  const interacted = useRef(false);

  // One event per visit, not one per slider tick.
  function markInteracted() {
    if (!interacted.current) {
      interacted.current = true;
      trackEvent("quali-demo-interactie");
    }
  }

  const { slack, zone, call, alternative } = useMemo(() => {
    const needed = REST_OF_IN_LAP + pitLane + GARAGE + OUT_LAP + MARGIN;
    const slack = timeToFlag - needed;
    const zone = slack > 20 ? "green" : slack >= 0 ? "amber" : "red";
    const call =
      zone === "green"
        ? `RUN OK — ${slack}s slack, box now`
        : zone === "amber"
          ? `TIGHT — ${slack}s slack. No mistakes.`
          : `TOO TIGHT — miss by ${Math.abs(slack)}s. Cool lap, push next.`;
    const alternative =
      timeToFlag >= COOL_LAP + MARGIN
        ? `Alternative: cool lap (${COOL_LAP}s) + push on this set — starts with ${timeToFlag - COOL_LAP}s to spare.`
        : "Alternative: no time for a cool lap either — push now on this set.";
    return { slack, zone, call, alternative };
  }, [timeToFlag, pitLane]);

  const zoneStyles = {
    green: "border-green-flag/60 bg-green-flag/10 text-green-flag",
    amber: "border-amber-flag/60 bg-amber-flag/10 text-amber-flag",
    red: "border-red-flag/60 bg-red-flag/10 text-red-flag",
  }[zone];

  const breakdown = [
    { label: "Rest of in-lap", seconds: REST_OF_IN_LAP },
    { label: "Pit lane", seconds: pitLane },
    { label: "Garage: tyres + fuel", seconds: GARAGE },
    { label: "Out-lap", seconds: OUT_LAP },
    { label: "Safety margin", seconds: MARGIN },
  ];
  const needed = breakdown.reduce((sum, b) => sum + b.seconds, 0);

  return (
    <div className="rounded-2xl border border-line bg-panel p-5 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] tracking-widest text-fog">
            TRY IT — QUALI RUN? CALCULATOR
          </p>
          <p className="mt-2 max-w-md text-sm text-fog">
            Time to pit for fresh tyres and fuel and still{" "}
            <em className="text-paper not-italic">start</em> a flying lap
            before the flag? Drag the clock and watch the slack.
          </p>
        </div>
        <div
          className={`rounded-xl border px-4 py-3 text-center ${zoneStyles}`}
          aria-live="polite"
        >
          <p className="font-mono text-3xl font-bold tabular">
            {slack >= 0 ? "+" : ""}
            {slack}s
          </p>
          <p className="font-mono text-[11px] tracking-widest">SLACK</p>
        </div>
      </div>

      <p className="mt-5 font-mono text-base font-bold tracking-wide text-paper" aria-live="polite">
        <span className="mr-2 text-teal-glow" aria-hidden="true">▸</span>
        {call}
      </p>
      <p className="mt-1 text-sm text-fog">{alternative}</p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="time-to-flag" className="flex justify-between font-mono text-xs tracking-widest text-fog">
            <span>TIME TO FLAG</span>
            <span className="text-paper tabular">
              {Math.floor(timeToFlag / 60)}:{String(timeToFlag % 60).padStart(2, "0")}
            </span>
          </label>
          <input
            id="time-to-flag"
            type="range"
            min={60}
            max={600}
            step={5}
            value={timeToFlag}
            onChange={(e) => { markInteracted(); setTimeToFlag(Number(e.target.value)); }}
            className="mt-2 w-full accent-teal-300"
          />
        </div>
        <div>
          <label htmlFor="pit-lane" className="flex justify-between font-mono text-xs tracking-widest text-fog">
            <span>PIT LANE TIME</span>
            <span className="text-paper tabular">{pitLane}s</span>
          </label>
          <input
            id="pit-lane"
            type="range"
            min={14}
            max={36}
            step={1}
            value={pitLane}
            onChange={(e) => { markInteracted(); setPitLane(Number(e.target.value)); }}
            className="mt-2 w-full accent-teal-300"
          />
        </div>
      </div>

      <div className="mt-6" aria-hidden="true">
        <div className="flex h-3 w-full overflow-hidden rounded-full bg-panel-2">
          {breakdown.map((b, i) => (
            <div
              key={b.label}
              className="h-full transition-all duration-300"
              style={{
                width: `${(b.seconds / Math.max(timeToFlag, needed)) * 100}%`,
                backgroundColor: ["#2dd4bf", "#fbbf24", "#a7b6c2", "#4ade80", "#22303a"][i],
              }}
            />
          ))}
          {slack > 0 && (
            <div
              className="h-full bg-teal-glow/25 transition-all duration-300"
              style={{ width: `${(slack / Math.max(timeToFlag, needed)) * 100}%` }}
            />
          )}
        </div>
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-fog">
          {breakdown.map((b) => (
            <li key={b.label}>
              {b.label} <span className="text-paper tabular">{b.seconds}s</span>
            </li>
          ))}
          <li>
            Needed <span className="text-paper tabular">{needed}s</span>
          </li>
        </ul>
      </div>

      <p className="mt-4 text-xs text-fog">
        Simplified demo with assumed constants. In the app, PitAI measures
        pit entry, pit lane and garage time per circuit from your own stops —
        and labels every number as measured or assumed.
      </p>
    </div>
  );
}
