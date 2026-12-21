import { NextResponse } from "next/server";
import { subscribeToBeta, validateSignup } from "@/lib/beta-core.mjs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Basic in-memory rate limit: max 5 attempts per IP per 10 minutes.
// Limitation: per serverless instance, resets on cold start — enough to
// blunt casual abuse, not a substitute for a real limiter at scale.
const attempts = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS = 5;

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (attempts.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  attempts.set(ip, recent);
  return recent.length > MAX_ATTEMPTS;
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many attempts. Try again in a few minutes." },
      { status: 429 },
    );
  }

  let input: unknown;
  try {
    input = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const validation = validateSignup(input);
  if (!validation.ok) {
    return NextResponse.json(
      { error: validation.error },
      { status: validation.status },
    );
  }
  if (validation.honeypot) {
    return NextResponse.json({ ok: true });
  }

  const result = await subscribeToBeta(
    { email: validation.email },
    {
      apiKey: process.env.RESEND_API_KEY,
      audienceId: process.env.RESEND_AUDIENCE_ID,
      fromEmail: process.env.RESEND_FROM_EMAIL,
    },
    fetch,
  );
  return NextResponse.json(result.body, { status: result.status });
}
