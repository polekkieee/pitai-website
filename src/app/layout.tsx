import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://pitai.sampolak.nl";

// Umami website ID for pitai.sampolak.nl. Not a secret: it is printed
// in the public HTML of every tracked site. The env var can override
// it (e.g. a separate Umami website for preview deployments).
const umamiWebsiteId =
  process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID ??
  "b930f982-1c4e-4fc8-a282-75a63eccfe8e";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "PitAI — AI race engineer for F1 25 · Join the beta",
  description:
    "PitAI is an AI race engineer for F1 25, in development: a calm phone dash with a strategy verdict backed by deterministic maths and guardrails. Join the beta list.",
  keywords: [
    "F1 25",
    "race engineer",
    "strategy app",
    "telemetry dashboard",
    "sim racing",
    "PitAI",
  ],
  openGraph: {
    title: "PitAI — your AI race engineer for F1 25",
    description:
      "In development: a calm engineer dash with a strategy verdict you can trust. Join the beta list.",
    type: "website",
    siteName: "PitAI",
  },
  twitter: {
    card: "summary_large_image",
    title: "PitAI — your AI race engineer for F1 25",
    description:
      "In development: a calm engineer dash with a strategy verdict you can trust. Join the beta list.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        {umamiWebsiteId ? (
          <script
            defer
            src="/stats/script.js"
            data-website-id={umamiWebsiteId}
            data-host-url="/stats"
          />
        ) : null}
      </body>
    </html>
  );
}
