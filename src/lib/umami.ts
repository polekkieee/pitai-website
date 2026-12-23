// Umami analytics: privacy-friendly, no cookies, no PII in events.
// The tracker script is loaded in layout.tsx through the first-party
// /stats proxy. Events fired before it loads (or when it is blocked)
// are silently dropped — analytics must never break the page.

declare global {
  interface Window {
    umami?: {
      track: (
        event: string,
        data?: Record<string, string | number | boolean>,
      ) => void;
    };
  }
}

export function trackEvent(
  event: string,
  data?: Record<string, string | number | boolean>,
) {
  try {
    window.umami?.track(event, data);
  } catch {
    // Blocked or not loaded yet: ignore.
  }
}
