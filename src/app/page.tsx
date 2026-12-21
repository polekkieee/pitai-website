import DashMockup from "@/components/DashMockup";

const GITHUB_URL = "https://github.com/polekkieee/f1-strategy-app";

const features = [
  {
    title: "One verdict, not a data dump",
    body: "The dash shows what matters at a glance: the engineer's call, the cars around you, tyres and fuel. Radical calm — nothing shifts, pops up or covers the button while you drive.",
  },
  {
    title: "Guardrails against impossible advice",
    body: "Deterministic rules validate every AI plan before you see it. No pit stop in a sprint, no slicks as a rain answer, no forgetting the mandatory compound change. The maths is computed; the AI only judges and explains.",
  },
  {
    title: "Triggers that speak up on time",
    body: "Eleven deterministic triggers watch the race — safety car, pit window, tyre cliff, rain flip, penalty, damage, last laps — and refresh the plan when the situation actually changes, not on every tick.",
  },
  {
    title: "Rejoin traffic, projected",
    body: "PitAI simulates where you come out: clean air, traffic or a train, who still has to stop, and whether the undercut window is open. Stopping one lap earlier or later is compared, not guessed.",
  },
  {
    title: "Quali RUN? calculator",
    body: "Time to pit for fresh tyres and fuel and still start a flying lap before the flag? The calculator counts back from the flag and answers with slack in seconds — green, amber or red — plus the cool-lap alternative.",
  },
  {
    title: "Damage and penalties in seconds",
    body: "Wing damage becomes a measured loss per lap, weighed against pit loss and the laps remaining. Penalties get a plan: serve at the stop, or build the gap you need at the flag.",
  },
  {
    title: "Every session type, honestly",
    body: "Race, sprint, qualifying, practice and time trial each get the dash and advice that fit. No data means an honest empty state — never a fake zero dressed up as a measurement.",
  },
  {
    title: "Advice that learns",
    body: "Every call is logged locally with its context and outcome — followed or overridden — and one tap after the race marks it good or bad. Tuning happens on evidence from real sessions, not vibes.",
  },
];

const steps = [
  {
    n: "01",
    title: "The game broadcasts telemetry",
    body: "F1 25 sends UDP telemetry on your local network: lap times, gaps, tyres, fuel, weather, flags, the full field.",
  },
  {
    n: "02",
    title: "A local backend does the maths",
    body: "PitAI's backend on your PC parses the stream, computes options and guardrails deterministically, and asks the AI only for judgement — Groq's free tier or OpenAI, your key, your machine.",
  },
  {
    n: "03",
    title: "Your phone becomes the dash",
    body: "The Expo app shows the verdict, relative, tyres and fuel in landscape next to your wheel. One glance, one decision, eyes back on track.",
  },
];

const roadmap = [
  {
    when: "Now",
    title: "The engineer on the dash",
    body: "Verdict, triggers, rejoin projection, quali calculator, damage and penalty maths, advice logging — built and being tested on the rig.",
  },
  {
    when: "Next",
    title: "Deeper game knowledge",
    body: "Full telemetry coverage including flashbacks and lobby settings, rule tables for every format, and circuit constants learned from your own stops.",
  },
  {
    when: "Coming",
    title: "Talk to your engineer",
    body: "Push-to-talk voice conversation: ask “can I still make a run?” mid-quali and hear a short radio answer back. In development — the maths first, the voice second.",
  },
];

const faqs = [
  {
    q: "What do I need to run PitAI?",
    a: "F1 25 with UDP telemetry enabled, a PC on the same network running the PitAI backend, and a phone for the dash. For AI advice you add your own API key — Groq's free tier works without a credit card, OpenAI is supported too.",
  },
  {
    q: "Is it finished? Can I download it?",
    a: "PitAI is in active development. There is no app-store release yet; the code lives on GitHub, where you can run it yourself and follow along as features land.",
  },
  {
    q: "Does the AI ever give nonsense advice?",
    a: "That is exactly what the guardrails exist to prevent. Deterministic rules check every plan against the session, the weather timeline, your tyre sets and the mandatory-stop rule. A plan that breaks the rules is replaced before it reaches your dash.",
  },
  {
    q: "Which sessions does it understand?",
    a: "Race, sprint, qualifying (including shootout), practice and time trial. Each gets its own dash layout and advice mode; time trial and practice stay calm, with no AI calls interrupting your laps.",
  },
  {
    q: "Where does my data go?",
    a: "Telemetry stays on your local network. Advice logging is a local file on your PC. The only thing that leaves the machine is the strategy context sent to the AI provider you configured, with your own key.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-teal-glow focus:px-4 focus:py-2 focus:font-bold focus:text-ink"
      >
        Skip to content
      </a>

      <header className="border-b border-line">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#" className="flex items-center gap-2.5" aria-label="PitAI home">
            <span className="h-6 w-1.5 rounded-full bg-teal-glow" aria-hidden="true" />
            <span className="text-xl font-extrabold tracking-tight">PitAI</span>
          </a>
          <nav aria-label="Page sections" className="hidden items-center gap-7 text-sm text-fog md:flex">
            <a className="transition-colors hover:text-paper" href="#features">Features</a>
            <a className="transition-colors hover:text-paper" href="#how">How it works</a>
            <a className="transition-colors hover:text-paper" href="#roadmap">Roadmap</a>
            <a className="transition-colors hover:text-paper" href="#faq">FAQ</a>
          </nav>
          <a
            href={GITHUB_URL}
            className="rounded-md border border-line px-4 py-2 font-mono text-xs font-bold tracking-widest transition-colors hover:border-teal-glow hover:text-teal-glow"
          >
            GITHUB
          </a>
        </div>
      </header>

      <main id="main">
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-5 pb-16 pt-14 sm:px-8 sm:pt-20">
          <p className="font-mono text-xs font-bold tracking-[0.25em] text-teal-glow">
            AI RACE ENGINEER · FOR F1 25
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
            Box lap 18.
            <br />
            <span className="text-fog">Know why. Every lap.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-fog">
            PitAI turns your phone into a calm engineer dash: one clear
            strategy verdict, the cars around you, tyres and fuel — backed
            by deterministic maths and guardrails, so the advice can never
            be impossible.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={GITHUB_URL}
              className="rounded-md bg-teal-glow px-6 py-3 font-mono text-sm font-bold tracking-widest text-ink transition-opacity hover:opacity-85"
            >
              VIEW ON GITHUB
            </a>
            <a
              href="#how"
              className="rounded-md border border-line px-6 py-3 font-mono text-sm font-bold tracking-widest transition-colors hover:border-teal-glow hover:text-teal-glow"
            >
              HOW IT WORKS
            </a>
            <span className="font-mono text-xs tracking-widest text-fog">
              IN DEVELOPMENT · OPEN SOURCE
            </span>
          </div>

          <div className="mt-12">
            <DashMockup />
          </div>
        </section>

        {/* Features */}
        <section id="features" className="border-t border-line">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
            <p className="font-mono text-xs font-bold tracking-[0.25em] text-teal-glow">
              FEATURES
            </p>
            <h2 className="mt-3 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">
              Computed in code. Judged by AI. Checked before you see it.
            </h2>
            <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
              {features.map((feature) => (
                <article key={feature.title} className="bg-panel p-6 sm:p-7">
                  <h3 className="text-lg font-bold tracking-tight">
                    {feature.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-fog">{feature.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="border-t border-line">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
            <p className="font-mono text-xs font-bold tracking-[0.25em] text-teal-glow">
              HOW IT WORKS
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Game → backend → dash
            </h2>
            <ol className="mt-10 grid gap-8 md:grid-cols-3">
              {steps.map((step) => (
                <li key={step.n} className="border-l-2 border-teal-glow/60 pl-5">
                  <p className="tabular font-mono text-sm font-bold text-teal-glow">
                    {step.n}
                  </p>
                  <h3 className="mt-2 text-lg font-bold tracking-tight">
                    {step.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-fog">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Roadmap */}
        <section id="roadmap" className="border-t border-line">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
            <p className="font-mono text-xs font-bold tracking-[0.25em] text-teal-glow">
              ROADMAP
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              From dash to conversation
            </h2>
            <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
              {roadmap.map((item) => (
                <article key={item.title} className="bg-panel p-6 sm:p-7">
                  <p className="font-mono text-xs font-bold tracking-[0.25em] text-teal-glow">
                    {item.when.toUpperCase()}
                  </p>
                  <h3 className="mt-3 text-lg font-bold tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-fog">{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="border-t border-line">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
            <p className="font-mono text-xs font-bold tracking-[0.25em] text-teal-glow">
              FAQ
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Straight answers
            </h2>
            <div className="mt-8 divide-y divide-line border-y border-line">
              {faqs.map((faq) => (
                <details key={faq.q} className="group py-5">
                  <summary className="cursor-pointer list-none text-lg font-bold tracking-tight marker:hidden [&::-webkit-details-marker]:hidden">
                    {faq.q}
                    <span
                      aria-hidden="true"
                      className="float-right font-mono text-teal-glow transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-3xl leading-relaxed text-fog">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-line">
          <div className="mx-auto max-w-6xl px-5 py-16 text-center sm:px-8 sm:py-24">
            <p className="font-mono text-xs font-bold tracking-[0.25em] text-teal-glow">
              IN DEVELOPMENT
            </p>
            <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-5xl">
              Your engineer is on the pit wall.
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-fog">
              PitAI is being built in the open. Run it yourself, follow the
              pull requests, and watch the voice engineer take shape.
            </p>
            <a
              href={GITHUB_URL}
              className="mt-8 inline-block rounded-md bg-teal-glow px-8 py-3.5 font-mono text-sm font-bold tracking-widest text-ink transition-opacity hover:opacity-85"
            >
              GITHUB.COM/POLEKKIEE/F1-STRATEGY-APP
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 text-sm text-fog sm:px-8">
          <p className="flex items-center gap-2.5">
            <span className="h-5 w-1 rounded-full bg-teal-glow" aria-hidden="true" />
            <span className="font-extrabold text-paper">PitAI</span>
            <span>· AI race engineer for F1 25</span>
          </p>
          <p className="max-w-3xl leading-relaxed">
            PitAI is an independent fan project and is not affiliated with
            Formula 1, the FIA, EA or Codemasters. F1 and related marks
            belong to their respective owners.
          </p>
        </div>
      </footer>
    </div>
  );
}
