// PitAI email templates for Resend.
//
// Deliverability rules baked in (the first welcome mail landed in spam
// while DNS auth was still propagating, so these stay conservative):
// - Always ship a plain-text part alongside the HTML.
// - No images at all: the logo is styled text, nothing to block.
// - Links only to pitai.sampolak.nl, no shorteners, no tracking pixels
//   of our own (Resend adds its own if enabled in the dashboard).
// - Honest subject lines, real preheader text, balanced text/HTML.
//
// Layout is table-based with inline CSS only, so it renders the same in
// Gmail, Apple Mail and Outlook. No flex/grid, no external fonts or CSS.
//
// The beta-launch and dev-update templates are meant for Resend
// Broadcasts: paste the generated HTML (emails/preview-*.html) into the
// broadcast editor. Their footer contains the
// {{{RESEND_UNSUBSCRIBE_URL}}} placeholder, which Resend replaces with a
// per-contact unsubscribe link when sending a broadcast. The welcome
// email is transactional (sent via the API on signup) and deliberately
// does NOT contain that placeholder.

const SITE_URL = "https://pitai.sampolak.nl";

// Site design tokens (src/app/globals.css), inlined for email clients.
const C = {
  ink: "#07090b",
  panel: "#0e1216",
  panel2: "#131a20",
  line: "#22303a",
  fog: "#a7b6c2",
  paper: "#eef4f7",
  teal: "#2dd4bf",
};
const SANS =
  "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";
const MONO = "ui-monospace,'SF Mono',Menlo,Consolas,'Liberation Mono',monospace";

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

// Only ever link to our own domain; anything else falls back to the site.
function safeUrl(url) {
  if (typeof url === "string" && url.startsWith(`${SITE_URL}/`)) return url;
  if (url === SITE_URL) return url;
  return SITE_URL;
}

function button(label, url) {
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:28px 0 8px 0;">
  <tr>
    <td align="center" bgcolor="${C.teal}" style="border-radius:6px;">
      <a href="${url}" target="_blank" style="display:inline-block;padding:14px 28px;font-family:${SANS};font-size:15px;font-weight:700;color:${C.ink};text-decoration:none;border-radius:6px;">${label}</a>
    </td>
  </tr>
</table>`;
}

function callRow(label, text) {
  return `<tr>
    <td style="padding:10px 0;border-top:1px solid ${C.line};font-family:${MONO};font-size:12px;letter-spacing:1px;color:${C.teal};white-space:nowrap;vertical-align:top;">${label}</td>
    <td style="padding:10px 0 10px 16px;border-top:1px solid ${C.line};font-family:${SANS};font-size:15px;line-height:1.55;color:${C.paper};vertical-align:top;">${text}</td>
  </tr>`;
}

/**
 * Shared shell: dark panel, vertical teal side line (the dash motif),
 * styled-text logo, preheader, footer.
 */
function shell({ preheader, headline, bodyHtml, footerHtml }) {
  return `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="dark">
<meta name="supported-color-schemes" content="dark">
<title>PitAI</title>
</head>
<body style="margin:0;padding:0;background-color:${C.ink};">
<div style="display:none;font-size:1px;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;">${preheader}&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:${C.ink};">
  <tr>
    <td align="center" style="padding:32px 16px;">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background-color:${C.panel};border:1px solid ${C.line};border-radius:10px;">
        <tr>
          <td width="4" bgcolor="${C.teal}" style="width:4px;background-color:${C.teal};border-radius:10px 0 0 10px;font-size:0;line-height:0;">&nbsp;</td>
          <td style="padding:36px 40px 32px 36px;">
            <p style="margin:0 0 28px 0;font-family:${MONO};font-size:15px;font-weight:700;letter-spacing:3px;color:${C.paper};">PIT<span style="color:${C.teal};">AI</span><span style="color:${C.fog};font-weight:400;letter-spacing:1px;"> &nbsp;RACE ENGINEER</span></p>
            <h1 style="margin:0 0 16px 0;font-family:${SANS};font-size:30px;line-height:1.2;font-weight:800;color:${C.paper};">${headline}</h1>
            ${bodyHtml}
          </td>
        </tr>
        <tr>
          <td width="4" bgcolor="${C.teal}" style="width:4px;background-color:${C.teal};font-size:0;line-height:0;">&nbsp;</td>
          <td style="padding:20px 40px 28px 36px;border-top:1px solid ${C.line};">
            ${footerHtml}
            <p style="margin:14px 0 0 0;font-family:${SANS};font-size:12px;line-height:1.6;color:${C.fog};">PitAI is an independent project and is not affiliated with Formula 1, the FIA, EA or Codemasters.</p>
          </td>
        </tr>
      </table>
      <p style="margin:18px 0 0 0;font-family:${MONO};font-size:11px;letter-spacing:2px;color:${C.fog};">BOX LAP 18. KNOW WHY. EVERY LAP.</p>
    </td>
  </tr>
</table>
</body>
</html>`;
}

function p(text) {
  return `<p style="margin:0 0 16px 0;font-family:${SANS};font-size:16px;line-height:1.65;color:${C.paper};">${text}</p>`;
}

const FOOTER_TEXT =
  "PitAI is an independent project and is not affiliated with Formula 1, the FIA, EA or Codemasters.";

/**
 * Transactional welcome email, sent once on beta signup.
 * No unsubscribe placeholder: this is not a broadcast.
 */
export function welcomeEmail() {
  const subject = "You're on the PitAI beta list";
  const roadmapUrl = `${SITE_URL}/#roadmap`;
  const html = shell({
    preheader:
      "Copy that — you're on the list. One email when the beta opens, nothing before that.",
    headline: "Copy that.<br>You're on the list.",
    bodyHtml: [
      p(
        "PitAI is an AI race engineer for F1 25, currently in development: a calm phone dash that gives you one strategy verdict at a time — <strong>box lap 18, and here's why</strong> — backed by deterministic maths and guardrails that reject impossible advice before you ever see it.",
      ),
      `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:8px 0 4px 0;">
        ${callRow("NOW", "Building the dash, the strategy core and the quali run-timing calculator.")}
        ${callRow("NEXT", "A closed beta for the people on this list. That's you.")}
        ${callRow("THEN", "One email with everything you need to run it. No newsletter in between.")}
      </table>`,
      button("See what's coming", roadmapUrl),
      p(
        `Curious how the quali calculator thinks? There's a playable demo on <a href="${SITE_URL}/#demo" target="_blank" style="color:${C.teal};text-decoration:underline;">pitai.sampolak.nl</a>.`,
      ),
    ].join("\n"),
    footerHtml: `<p style="margin:0;font-family:${SANS};font-size:12px;line-height:1.6;color:${C.fog};">You're receiving this because you joined the beta list at <a href="${SITE_URL}" target="_blank" style="color:${C.fog};text-decoration:underline;">pitai.sampolak.nl</a>. We'll only email you when the beta opens.</p>`,
  });
  const text = [
    "COPY THAT. YOU'RE ON THE LIST.",
    "",
    "PitAI is an AI race engineer for F1 25, currently in development:",
    "a calm phone dash that gives you one strategy verdict at a time —",
    "box lap 18, and here's why — backed by deterministic maths and",
    "guardrails that reject impossible advice before you ever see it.",
    "",
    "NOW   Building the dash, the strategy core and the quali",
    "      run-timing calculator.",
    "NEXT  A closed beta for the people on this list. That's you.",
    "THEN  One email with everything you need to run it.",
    "      No newsletter in between.",
    "",
    `See what's coming: ${roadmapUrl}`,
    `Try the quali calculator demo: ${SITE_URL}/#demo`,
    "",
    "— PitAI",
    "",
    "You're receiving this because you joined the beta list at",
    "pitai.sampolak.nl. We'll only email you when the beta opens.",
    FOOTER_TEXT,
  ].join("\n");
  return { subject, html, text };
}

/**
 * Beta-launch announcement for a Resend Broadcast to the audience.
 * Footer carries the {{{RESEND_UNSUBSCRIBE_URL}}} placeholder that
 * Resend replaces per contact when sending a broadcast.
 */
export function betaLaunchEmail({ ctaUrl, version } = {}) {
  const url = safeUrl(ctaUrl);
  const versionLabel = version ? ` ${escapeHtml(version)}` : "";
  const subject = "The PitAI beta is open";
  const html = shell({
    preheader:
      "Lights out: the PitAI beta is open for everyone on the list. Here's how to get on track.",
    headline: "Lights out.<br>The beta is open.",
    bodyHtml: [
      p(
        `The wait is over: PitAI${versionLabel} is ready for its first drivers. You signed up for exactly this moment, so here's your call to the grid.`,
      ),
      `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:8px 0 4px 0;">
        ${callRow("STEP 1", "Open the beta page and follow the setup for your platform.")}
        ${callRow("STEP 2", "Point F1 25's UDP telemetry at PitAI and put the dash on your phone.")}
        ${callRow("STEP 3", "Drive. The engineer calls the strategy, you make the corner.")}
      </table>`,
      button("Get PitAI beta", url),
      p(
        "It's a beta, so expect rough edges — and tell us about them. Every bug report and every &ldquo;that call was wrong&rdquo; makes the engineer smarter. Reply to this email or use the feedback link in the app.",
      ),
      p("See you on track.<br>— PitAI"),
    ].join("\n"),
    footerHtml: `<p style="margin:0;font-family:${SANS};font-size:12px;line-height:1.6;color:${C.fog};">You're receiving this because you joined the PitAI beta list at <a href="${SITE_URL}" target="_blank" style="color:${C.fog};text-decoration:underline;">pitai.sampolak.nl</a>. <a href="{{{RESEND_UNSUBSCRIBE_URL}}}" target="_blank" style="color:${C.fog};text-decoration:underline;">Unsubscribe</a></p>`,
  });
  const text = [
    "LIGHTS OUT. THE BETA IS OPEN.",
    "",
    `The wait is over: PitAI${version ? ` ${version}` : ""} is ready for its first drivers.`,
    "You signed up for exactly this moment, so here's your call to the grid.",
    "",
    "STEP 1  Open the beta page and follow the setup for your platform.",
    "STEP 2  Point F1 25's UDP telemetry at PitAI and put the dash",
    "        on your phone.",
    "STEP 3  Drive. The engineer calls the strategy, you make the corner.",
    "",
    `Get PitAI beta: ${url}`,
    "",
    "It's a beta, so expect rough edges — and tell us about them.",
    "Every bug report and every \"that call was wrong\" makes the",
    "engineer smarter. Reply to this email or use the feedback",
    "link in the app.",
    "",
    "See you on track.",
    "— PitAI",
    "",
    "You're receiving this because you joined the PitAI beta list at",
    "pitai.sampolak.nl.",
    "Unsubscribe: {{{RESEND_UNSUBSCRIBE_URL}}}",
    FOOTER_TEXT,
  ].join("\n");
  return { subject, html, text };
}

/**
 * Short development update for an occasional Resend Broadcast.
 * Keep these rare — the list was promised no newsletter.
 */
export function devUpdateEmail({ headline, intro, bullets = [], ctaLabel, ctaUrl } = {}) {
  const safeHeadline = escapeHtml(headline || "Pit wall update");
  const safeIntro = escapeHtml(
    intro || "A quick update from the PitAI garage.",
  );
  const items = (Array.isArray(bullets) ? bullets : [])
    .slice(0, 5)
    .map((b) => callRow("▸", escapeHtml(b)))
    .join("\n");
  const url = safeUrl(ctaUrl);
  const subject = `PitAI update: ${headline || "from the garage"}`;
  const html = shell({
    preheader: safeIntro,
    headline: safeHeadline,
    bodyHtml: [
      p(safeIntro),
      items
        ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:8px 0 4px 0;">${items}</table>`
        : "",
      button(escapeHtml(ctaLabel || "See what's new"), url),
      p("— PitAI"),
    ].join("\n"),
    footerHtml: `<p style="margin:0;font-family:${SANS};font-size:12px;line-height:1.6;color:${C.fog};">You're receiving this because you joined the PitAI beta list at <a href="${SITE_URL}" target="_blank" style="color:${C.fog};text-decoration:underline;">pitai.sampolak.nl</a>. <a href="{{{RESEND_UNSUBSCRIBE_URL}}}" target="_blank" style="color:${C.fog};text-decoration:underline;">Unsubscribe</a></p>`,
  });
  const text = [
    safeHeadline.toUpperCase(),
    "",
    intro || "A quick update from the PitAI garage.",
    "",
    ...(Array.isArray(bullets) ? bullets.slice(0, 5).map((b) => `- ${b}`) : []),
    "",
    `${ctaLabel || "See what's new"}: ${url}`,
    "",
    "— PitAI",
    "",
    "You're receiving this because you joined the PitAI beta list at",
    "pitai.sampolak.nl.",
    "Unsubscribe: {{{RESEND_UNSUBSCRIBE_URL}}}",
    FOOTER_TEXT,
  ].join("\n");
  return { subject, html, text };
}
