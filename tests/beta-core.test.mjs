import { test } from "node:test";
import assert from "node:assert/strict";
import { subscribeToBeta, validateSignup } from "../src/lib/beta-core.mjs";

test("valid email passes, normalised", () => {
  assert.deepEqual(validateSignup({ email: "  Driver@Example.COM " }), {
    ok: true,
    email: "driver@example.com",
  });
});

test("invalid emails are rejected", () => {
  for (const email of ["", "nope", "a@b", "a b@c.com", 42, null]) {
    const r = validateSignup({ email });
    assert.equal(r.ok, false, String(email));
    assert.equal(r.status, 400);
  }
});

test("honeypot pretends success, stores nothing", () => {
  assert.deepEqual(
    validateSignup({ email: "bot@spam.example", company: "ACME" }),
    { ok: true, honeypot: true },
  );
});

test("missing env is an honest 503, never fake success", async () => {
  const r = await subscribeToBeta({ email: "a@b.com" }, {}, async () => {
    throw new Error("fetch must not be called without env");
  });
  assert.equal(r.status, 503);
  assert.match(r.body.error, /not open yet/);
});

test("creates Resend audience contact", async () => {
  const calls = [];
  const fetchFn = async (url, init) => {
    calls.push({ url, init });
    return { ok: true, status: 201, text: async () => "{}" };
  };
  const r = await subscribeToBeta(
    { email: "a@b.com" },
    { apiKey: "re_test", audienceId: "aud_1" },
    fetchFn,
  );
  assert.equal(r.status, 200);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, "https://api.resend.com/audiences/aud_1/contacts");
  assert.equal(calls[0].init.headers.Authorization, "Bearer re_test");
  assert.deepEqual(JSON.parse(calls[0].init.body), {
    email: "a@b.com",
    unsubscribed: false,
  });
});

test("already-subscribed counts as success, no welcome email", async () => {
  let calls = 0;
  const fetchFn = async () => {
    calls += 1;
    return {
      ok: false,
      status: 422,
      text: async () => "Contact already exists",
    };
  };
  const r = await subscribeToBeta(
    { email: "a@b.com" },
    { apiKey: "k", audienceId: "aud", fromEmail: "PitAI <beta@example.com>" },
    fetchFn,
  );
  assert.equal(r.status, 200);
  assert.equal(r.body.alreadySubscribed, true);
  assert.equal(calls, 1);
});

test("welcome email only when sender configured", async () => {
  const urls = [];
  const bodies = [];
  const fetchFn = async (url, init) => {
    urls.push(url);
    bodies.push(JSON.parse(init.body));
    return { ok: true, status: 200, text: async () => "{}" };
  };
  const r = await subscribeToBeta(
    { email: "a@b.com" },
    { apiKey: "k", audienceId: "aud", fromEmail: "PitAI <beta@example.com>" },
    fetchFn,
  );
  assert.equal(r.status, 200);
  assert.deepEqual(urls, [
    "https://api.resend.com/audiences/aud/contacts",
    "https://api.resend.com/emails",
  ]);
  // Welcome mail ships subject + HTML + plain-text parts.
  assert.equal(bodies[1].subject, "You're on the PitAI beta list");
  assert.match(bodies[1].html, /Copy that/);
  assert.match(bodies[1].text, /COPY THAT/);
  assert.doesNotMatch(bodies[1].html, /RESEND_UNSUBSCRIBE_URL/);
});

test("Resend failure is a 502, not success", async () => {
  const r = await subscribeToBeta(
    { email: "a@b.com" },
    { apiKey: "k", audienceId: "aud" },
    async () => ({ ok: false, status: 500, text: async () => "boom" }),
  );
  assert.equal(r.status, 502);
});
