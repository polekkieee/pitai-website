import BetaForm from "@/components/BetaForm";
import QualiDemo from "@/components/QualiDemo";
import TelemetryHero from "@/components/TelemetryHero";
import { CircuitLine, GapChart, Reveal, TyreWear } from "@/components/Visuals";

const FEATURES = [
  {
    title: "One verdict, not a data dump",
    body: "The engineer's call, the cars around you, tyres and fuel. Radical calm — nothing shifts, pops up or covers the button while you drive.",
    visual: "verdict",
  },
  {
    title: "Guardrails against impossible advice",
    body: "Deterministic rules validate every AI plan before you see it. No pit stop in a sprint, no slicks as a rain answer, no forgetting the mandatory compound change.",
    visual: "shield",
  },
  {
    title: "Triggers that speak up on time",
    body: "Eleven deterministic triggers watch the race — safety car, pit window, tyre cliff, rain flip, penalty, damage — and refresh the plan when the situation actually changes.",
    visual: "triggers",
  },
  {
    title: "Rejoin traffic, projected",
    body: "PitAI simulates where you come out: clean air, traffic or a train, who still has to stop, and whether the undercut window is open.",
    visual: "gap",
  },
  {
    title: "Damage and penalties in seconds",
    body: "Wing damage becomes a measured loss per lap, weighed against pit loss and laps remaining. Penalties get a plan: serve at the stop, or build the gap you need.",
    visual: "damage",
  },
  {
    title: "Advice that learns",
    body: "Every call is logged locally with its context and outcome — followed or overridden — and one tap after the race marks it good or bad. Tuning on evidence, not vibes.",
    visual: "learn",
  },
] as const;

function FeatureVisual({ kind }: { kind: (typeof FEATURES)[number]["visual"] }) {
  if (kind === "gap") return <GapChart />;
  if (kind === "verdict") {
    return (
      <div aria-hidden="true" className="rounded-lg bg-panel-2 px-4 py-3">
        <p className="font-mono text-[11px] tracking-widest text-fog">VERDICT</p>
        <p className="mt-1 font-mono text-lg font-bold text-paper">
          BOX LAP 18 <span className="text-teal-glow">→ MEDIUM</span>
        </p>
        <p className="text-sm text-fog">Undercut window open, clean air behind P9.</p>
      </div>
    );
  }
  if (kind === "shield") {
    return (
      <div aria-hidden="true" className="space-y-1.5 font-mono text-xs">
        <p className="rounded bg-panel-2 px-3 py-2 text-red-flag line-through decoration-red-flag/70">
          “Box for mediums, rain coming” — sprint, lap 2
        </p>
        <p className="rounded bg-panel-2 px-3 py-2 text-green-flag">
          ✓ Rejected by guardrails. Stay out.
        </p>
      </div>
    );
  }
  if (kind === "triggers") {
    return (
      <div aria-hidden="true" className="flex flex-wrap gap-1.5 font-mono text-[11px]">
        {["SAFETY CAR", "PIT WINDOW", "TYRE CLIFF", "RAIN FLIP", "PENALTY", "DAMAGE", "LAST 5 LAPS", "+4"].map(
          (t) => (
            <span key={t} className="rounded-full border border-line bg-panel-2 px-2.5 py-1 text-fog">
              {t}
            </span>
          ),
        )}
      </div>
    );
  }
  if (kind === "damage") {
    return (
      <div aria-hidden="true" className="rounded-lg bg-panel-2 px-4 py-3 font-mono text-sm">
        <p className="text-paper">
          Front wing damage <span className="text-amber-flag tabular">+1.08s/lap</span>
        </p>
        <p className="mt-1 text-fog">
          14 laps left = 15.1s lost. Pit loss 22s. <span className="text-teal-glow">Stay out, repair at the stop.</span>
        </p>
      </div>
    );
  }
  return (
    <div aria-hidden="true" className="flex flex-wrap items-center gap-3">
      <span className="rounded-lg bg-green-flag/15 px-4 py-2 font-mono text-sm font-bold text-green-flag">GOOD CALL</span>
      <span className="rounded-lg bg-red-flag/15 px-4 py-2 font-mono text-sm font-bold text-red-flag">BAD CALL</span>
      <span className="font-mono text-[11px] text-fog">ONE TAP, POST-RACE</span>
    </div>
  );
}

const ROADMAP = [
  {
    phase: "NOW",
    title: "The engineer on the dash",
    body: "Verdict, triggers, rejoin projection, quali calculator, damage and penalty maths, advice logging — built and being tested on the rig, every week.",
  },
  {
    phase: "NEXT",
    title: "Deeper game knowledge",
    body: "Full telemetry coverage including flashbacks and lobby settings, rule tables for every format, circuit constants learned from your own stops.",
  },
  {
    phase: "COMING",
    title: "Talk to your engineer",
    body: "Push-to-talk voice conversation: ask “can I still make a run?” mid-quali and hear a short radio answer back. The maths first, the voice second.",
  },
];

const FAQ = [
  {
    q: "What is PitAI, exactly?",
    a: "An AI race engineer for F1 25, in active development. A local backend reads the game's UDP telemetry, does the strategy maths deterministically, and your phone becomes a calm engineer dash next to your wheel.",
  },
  {
    q: "When does the beta open?",
    a: "When the core loop — verdict, triggers, quali calculator — survives real rig testing without embarrassing itself. Join the list and you'll get exactly one email when it's ready.",
  },
  {
    q: "What will I need to run it?",
    a: "F1 25 with UDP telemetry enabled, a PC on the same network running the PitAI backend, and a phone for the dash. For AI advice you add your own API key — Groq's free tier works without a credit card.",
  },
  {
    q: "Does the AI ever give nonsense advice?",
    a: "That's exactly what the guardrails exist to prevent. Deterministic rules check every plan against the session, the weather timeline, your tyre sets and the mandatory-stop rule. A plan that breaks the rules is replaced before it reaches your dash.",
  },
  {
    q: "Where does my data go?",
    a: "Telemetry stays on your local network and advice logging is a local file on your PC. The only thing that leaves the machine is the strategy context sent to the AI provider you configured, with your own key. Your beta email is used for one launch email, nothing else.",
  },
];

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-6xl px-5 pb-20 sm:px-8">
      <header className="flex items-center justify-between py-6">
        <p className="font-mono text-lg font-bold tracking-wide">
          <span className="mr-2 inline-block h-5 w-1.5 rounded bg-teal-glow align-middle" aria-hidden="true" />
          PitAI
        </p>
        <nav aria-label="Page" className="flex items-center gap-5 font-mono text-xs tracking-widest text-fog">
          <a href="#features" data-umami-event="nav-klik" data-umami-event-locatie="features" className="hidden hover:text-paper sm:inline">FEATURES</a>
          <a href="#demo" data-umami-event="nav-klik" data-umami-event-locatie="demo" className="hidden hover:text-paper sm:inline">DEMO</a>
          <a href="#roadmap" data-umami-event="nav-klik" data-umami-event-locatie="roadmap" className="hidden hover:text-paper sm:inline">ROADMAP</a>
          <a
            href="#beta"
            data-umami-event="cta-klik"
            data-umami-event-locatie="nav"
            className="rounded-lg bg-teal-glow px-4 py-2 font-bold text-ink transition-transform hover:-translate-y-0.5"
          >
            JOIN THE BETA
          </a>
        </nav>
      </header>

      <section className="grid items-center gap-10 pt-8 lg:grid-cols-2 lg:pt-14">
        <div className="rise">
          <p className="font-mono text-xs tracking-[0.25em] text-teal-glow">
            AI RACE ENGINEER · FOR F1 25 · IN DEVELOPMENT
          </p>
          <h1 className="mt-4 text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
            Box lap 18.
            <br />
            Know why.
            <br />
            <span className="text-teal-glow">Every lap.</span>
          </h1>
          <p className="mt-5 max-w-lg text-lg text-fog">
            PitAI is being built right now: a calm engineer dash on your phone,
            backed by deterministic maths and guardrails — so the advice can
            never be impossible. Join the beta list and be there when it opens.
          </p>
          <div id="beta" className="mt-7 max-w-lg scroll-mt-24">
            <BetaForm location="hero" />
          </div>
        </div>
        <div className="rise">
          <TelemetryHero />
        </div>
      </section>

      <div className="mt-14">
        <CircuitLine />
      </div>

      <section id="features" className="scroll-mt-24 pt-10">
        <Reveal>
          <p className="font-mono text-xs tracking-[0.25em] text-teal-glow">FEATURES</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
            Computed in code. Judged by AI. Checked before you see it.
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {FEATURES.map((feature, i) => (
            <Reveal key={feature.title} delay={(i % 2) * 90}>
              <article className="h-full rounded-2xl border border-line bg-panel p-6 transition-colors hover:border-teal-glow/40">
                <h3 className="text-lg font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fog">{feature.body}</p>
                <div className="mt-5">
                  <FeatureVisual kind={feature.visual} />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-5">
          <div className="grid items-center gap-6 rounded-2xl border border-line bg-panel p-6 md:grid-cols-2">
            <div>
              <h3 className="text-lg font-semibold">Tyres, fuel, gaps — at a glance</h3>
              <p className="mt-2 text-sm leading-relaxed text-fog">
                Per-tyre wear and temperature, fuel in laps, ERS, the cars
                around you. Every session type gets the dash that fits: race,
                sprint, qualifying, practice and time trial — and no data means
                an honest empty state, never a fake zero.
              </p>
            </div>
            <TyreWear />
          </div>
        </Reveal>
      </section>

      <section id="demo" className="scroll-mt-24 pt-16">
        <Reveal>
          <p className="font-mono text-xs tracking-[0.25em] text-teal-glow">INTERACTIVE DEMO</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            The question every quali asks.
          </h2>
          <p className="mt-3 max-w-2xl text-fog">
            You're on a worn set, the clock is running, and nobody tells you if
            there's time for fresh tyres and one more flying lap. PitAI counts
            back from the flag and answers in seconds.
          </p>
        </Reveal>
        <Reveal className="mt-8">
          <QualiDemo />
        </Reveal>
      </section>

      <section className="pt-16">
        <Reveal>
          <p className="font-mono text-xs tracking-[0.25em] text-teal-glow">HOW IT WORKS</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Game → backend → dash
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            {
              step: "01",
              title: "The game broadcasts telemetry",
              body: "F1 25 sends UDP telemetry on your local network: lap times, gaps, tyres, fuel, weather, flags, the full field.",
            },
            {
              step: "02",
              title: "A local backend does the maths",
              body: "PitAI's backend on your PC parses the stream, computes options and guardrails deterministically, and asks the AI only for judgement — your key, your machine.",
            },
            {
              step: "03",
              title: "Your phone becomes the dash",
              body: "The app shows the verdict, relative, tyres and fuel in landscape next to your wheel. One glance, one decision, eyes back on track.",
            },
          ].map((item, i) => (
            <Reveal key={item.step} delay={i * 90}>
              <article className="h-full rounded-2xl border border-line bg-panel p-6">
                <p className="font-mono text-sm font-bold text-teal-glow">{item.step}</p>
                <h3 className="mt-3 text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fog">{item.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="roadmap" className="scroll-mt-24 pt-16">
        <Reveal>
          <p className="font-mono text-xs tracking-[0.25em] text-teal-glow">ROADMAP</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            From dash to conversation
          </h2>
          <p className="mt-3 max-w-2xl text-fog">
            PitAI is built in the open, in phases — each one tested on a real
            rig before the next starts. Beta testers get in as phases land.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {ROADMAP.map((item, i) => (
            <Reveal key={item.phase} delay={i * 90}>
              <article className="relative h-full overflow-hidden rounded-2xl border border-line bg-panel p-6">
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-1 bg-teal-glow"
                  style={{ opacity: 1 - i * 0.3 }}
                />
                <p className="font-mono text-xs font-bold tracking-[0.25em] text-teal-glow">
                  {item.phase}
                </p>
                <h3 className="mt-3 text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fog">{item.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="pt-16">
        <Reveal>
          <p className="font-mono text-xs tracking-[0.25em] text-teal-glow">FAQ</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Straight answers</h2>
        </Reveal>
        <div className="mt-8 divide-y divide-line rounded-2xl border border-line bg-panel">
          {FAQ.map((item) => (
            <details key={item.q} className="group px-6 py-5">
              <summary className="cursor-pointer list-none font-semibold marker:hidden">
                {item.q}
                <span aria-hidden="true" className="float-right font-mono text-teal-glow transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-fog">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="pt-16">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-teal-glow/30 bg-panel px-6 py-12 text-center sm:px-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-glow to-transparent"
            />
            <p className="font-mono text-xs tracking-[0.25em] text-teal-glow">BETA LIST OPEN</p>
            <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold tracking-tight sm:text-5xl">
              Your engineer is on the pit wall.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-fog">
              PitAI is in development and the beta opens in phases. Leave your
              email and you'll hear it first — one message, when it matters.
            </p>
            <div className="mx-auto mt-8 max-w-lg text-left">
              <BetaForm location="footer" />
            </div>
          </div>
        </Reveal>
      </section>

      <footer className="mt-16 flex flex-col gap-3 border-t border-line pt-8 text-sm text-fog sm:flex-row sm:items-center sm:justify-between">
        <p>
          PitAI — an AI race engineer for F1 25, in development.{" "}
          <a
            href="https://github.com/polekkieee/f1-strategy-app"
            data-umami-event="github-klik"
            data-umami-event-locatie="footer"
            className="underline decoration-line underline-offset-4 hover:text-paper"
          >
            Built in the open on GitHub
          </a>
          .
        </p>
        <p className="max-w-md text-xs">
          PitAI is not affiliated with Formula 1, the FIA, EA or Codemasters.
        </p>
      </footer>
    </main>
  );
}
