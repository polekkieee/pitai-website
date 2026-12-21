// Core beta-signup logic, kept framework-free so it can be unit tested
// with plain `node --test` (see tests/beta-core.test.mjs).
// The Next.js route in src/app/api/beta/route.ts is a thin wrapper.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateSignup(input) {
  if (!input || typeof input !== "object") {
    return { ok: false, status: 400, error: "Invalid request." };
  }
  // Honeypot: real users never fill the hidden "company" field.
  // Pretend success so bots learn nothing, but store nothing.
  if (typeof input.company === "string" && input.company.trim() !== "") {
    return { ok: true, honeypot: true };
  }
  const email =
    typeof input.email === "string" ? input.email.trim().toLowerCase() : "";
  if (!email || email.length > 254 || !EMAIL_RE.test(email)) {
    return { ok: false, status: 400, error: "Enter a valid email address." };
  }
  return { ok: true, email };
}

/**
 * @param {{email: string}} signup
 * @param {{apiKey?: string, audienceId?: string, fromEmail?: string}} env
 * @param {typeof fetch} fetchFn
 * @returns {Promise<{status: number, body: object}>}
 */
export async function subscribeToBeta(signup, env, fetchFn) {
  if (!env.apiKey || !env.audienceId) {
    // Honest failure: never fake a successful signup.
    return {
      status: 503,
      body: {
        error:
          "Beta signup is not open yet — the list is still being wired up. Check back soon.",
      },
    };
  }

  const headers = {
    Authorization: `Bearer ${env.apiKey}`,
    "Content-Type": "application/json",
  };

  let contactRes;
  try {
    contactRes = await fetchFn(
      `https://api.resend.com/audiences/${encodeURIComponent(env.audienceId)}/contacts`,
      {
        method: "POST",
        headers,
        body: JSON.stringify({ email: signup.email, unsubscribed: false }),
      },
    );
  } catch {
    return {
      status: 502,
      body: { error: "Could not reach the signup service. Try again in a minute." },
    };
  }

  if (!contactRes.ok) {
    const text = await contactRes.text().catch(() => "");
    const alreadyExists =
      contactRes.status === 409 ||
      (contactRes.status === 422 && /exist|already/i.test(text));
    if (!alreadyExists) {
      return {
        status: 502,
        body: { error: "Signup failed on our side. Try again in a minute." },
      };
    }
    // Already on the list counts as success — no duplicate welcome email.
    return { status: 200, body: { ok: true, alreadySubscribed: true } };
  }

  // Optional welcome email, only when a verified sender is configured.
  // A failed welcome email must not fail the signup itself.
  if (env.fromEmail) {
    try {
      await fetchFn("https://api.resend.com/emails", {
        method: "POST",
        headers,
        body: JSON.stringify({
          from: env.fromEmail,
          to: [signup.email],
          subject: "You're on the PitAI beta list",
          text: [
            "You're in.",
            "",
            "PitAI is an AI race engineer for F1 25, currently in development.",
            "When the beta opens, you'll get one email with everything you need to run it.",
            "No spam, no newsletter — just that.",
            "",
            "— PitAI",
          ].join("\n"),
        }),
      });
    } catch {
      // Signup already stored; ignore welcome-email failures.
    }
  }

  return { status: 200, body: { ok: true } };
}
