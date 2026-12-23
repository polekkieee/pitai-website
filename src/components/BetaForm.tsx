"use client";

import { useId, useState } from "react";
import { trackEvent } from "@/lib/umami";

type State =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "success"; already: boolean }
  | { kind: "error"; message: string };

export default function BetaForm({
  compact = false,
  location = "hero",
}: {
  compact?: boolean;
  location?: "hero" | "footer";
}) {
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [state, setState] = useState<State>({ kind: "idle" });
  const emailId = useId();
  const statusId = useId();

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setState({ kind: "loading" });
    try {
      const res = await fetch("/api/beta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, company }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        alreadySubscribed?: boolean;
        error?: string;
      };
      if (res.ok && data.ok) {
        // No email address in the event, ever.
        trackEvent("beta-signup", {
          location,
          already: Boolean(data.alreadySubscribed),
        });
        setState({ kind: "success", already: Boolean(data.alreadySubscribed) });
      } else {
        trackEvent("beta-signup-error", { location, status: res.status });
        setState({
          kind: "error",
          message: data.error ?? "Something went wrong. Try again in a minute.",
        });
      }
    } catch {
      trackEvent("beta-signup-error", { location, status: 0 });
      setState({
        kind: "error",
        message: "Could not reach the signup service. Try again in a minute.",
      });
    }
  }

  if (state.kind === "success") {
    return (
      <div
        role="status"
        className="rounded-xl border border-teal-glow/50 bg-teal-glow/10 px-5 py-4"
      >
        <p className="font-mono text-sm font-semibold tracking-wide text-teal-glow">
          {state.already ? "ALREADY ON THE LIST — COPY THAT." : "YOU'RE ON THE LIST. COPY THAT."}
        </p>
        <p className="mt-1 text-sm text-fog">
          One email when the beta opens. Nothing else.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="w-full">
      <label htmlFor={emailId} className="sr-only">
        Email address for the PitAI beta
      </label>
      <div
        className={`flex flex-col gap-3 ${compact ? "" : "sm:flex-row"}`}
      >
        <input
          id={emailId}
          type="email"
          name="email"
          autoComplete="email"
          required
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-describedby={statusId}
          className="min-h-12 flex-1 rounded-xl border border-line bg-panel px-4 py-3 text-base text-paper placeholder:text-fog/70 focus:border-teal-glow"
        />
        {/* Honeypot: hidden from humans, tempting for bots. */}
        <input
          type="text"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="absolute -left-[9999px] h-0 w-0 opacity-0"
        />
        <button
          type="submit"
          disabled={state.kind === "loading"}
          className="min-h-12 shrink-0 rounded-xl bg-teal-glow px-6 py-3 font-mono text-sm font-bold tracking-wide text-ink transition-transform hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-60"
        >
          {state.kind === "loading" ? "JOINING…" : "JOIN THE BETA"}
        </button>
      </div>
      <p id={statusId} role="status" aria-live="polite" className="mt-2 min-h-5 text-sm">
        {state.kind === "error" ? (
          <span className="text-red-flag">{state.message}</span>
        ) : (
          <span className="text-fog">
            One email when the beta opens. No spam, no newsletter.
          </span>
        )}
      </p>
    </form>
  );
}
