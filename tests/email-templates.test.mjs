import { test } from "node:test";
import assert from "node:assert/strict";
import {
  welcomeEmail,
  betaLaunchEmail,
  devUpdateEmail,
} from "../src/lib/email-templates.mjs";

const UNSUB = "{{{RESEND_UNSUBSCRIBE_URL}}}";

function linksOf(html) {
  return [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
}

for (const [name, make] of [
  ["welcome", () => welcomeEmail()],
  ["beta launch", () => betaLaunchEmail()],
  ["dev update", () => devUpdateEmail({ headline: "Test" })],
]) {
  test(`${name}: subject, html and text all present`, () => {
    const mail = make();
    assert.ok(mail.subject.length > 0);
    assert.match(mail.html, /<!DOCTYPE html>/);
    assert.ok(mail.text.length > 100);
    // No images, no external CSS/fonts: deliverability-safe.
    assert.doesNotMatch(mail.html, /<img|<link|@import|url\(http/);
    // Table layout with inline CSS, capped at 600px.
    assert.match(mail.html, /max-width:600px/);
    assert.doesNotMatch(mail.html, /display:\s*(flex|grid)/);
  });

  test(`${name}: links only to pitai.sampolak.nl (plus unsubscribe)`, () => {
    for (const href of linksOf(make().html)) {
      assert.ok(
        href.startsWith("https://pitai.sampolak.nl") || href === UNSUB,
        href,
      );
    }
  });
}

test("welcome is transactional: no unsubscribe placeholder", () => {
  const mail = welcomeEmail();
  assert.equal(mail.subject, "You're on the PitAI beta list");
  assert.doesNotMatch(mail.html, /RESEND_UNSUBSCRIBE_URL/);
  assert.doesNotMatch(mail.text, /RESEND_UNSUBSCRIBE_URL/);
  assert.match(mail.html, /joined the beta list at/);
  assert.match(mail.text, /joined the beta list at/);
});

test("beta launch carries the broadcast unsubscribe placeholder", () => {
  const mail = betaLaunchEmail();
  assert.match(mail.html, /\{\{\{RESEND_UNSUBSCRIBE_URL\}\}\}/);
  assert.match(mail.text, /\{\{\{RESEND_UNSUBSCRIBE_URL\}\}\}/);
});

test("beta launch CTA falls back to own domain for foreign URLs", () => {
  const mail = betaLaunchEmail({ ctaUrl: "https://evil.example/phish" });
  assert.doesNotMatch(mail.html, /evil\.example/);
  assert.match(mail.html, /https:\/\/pitai\.sampolak\.nl/);
});

test("dev update escapes user-supplied content", () => {
  const mail = devUpdateEmail({
    headline: "<script>alert(1)</script>",
    bullets: ["<b>bold</b>"],
  });
  assert.doesNotMatch(mail.html, /<script>/);
  assert.match(mail.html, /&lt;script&gt;/);
});
