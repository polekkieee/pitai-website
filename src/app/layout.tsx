import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: "PitAI — your AI race engineer for F1 25",
  description:
    "PitAI turns your phone into a calm race-engineer dash for F1 25: a clear strategy verdict, relative gaps, tyres and fuel, with deterministic guardrails so the advice can never be impossible.",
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
      "A calm phone dash with a strategy verdict you can trust: deterministic maths, AI judgement, guardrails against impossible advice.",
    type: "website",
    siteName: "PitAI",
  },
  twitter: {
    card: "summary_large_image",
    title: "PitAI — your AI race engineer for F1 25",
    description:
      "A calm phone dash with a strategy verdict you can trust: deterministic maths, AI judgement, guardrails against impossible advice.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
