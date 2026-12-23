// First-party Umami collector proxy.
//
// The tracker posts to /stats/api/send on our own domain (harder for
// ad-blockers to strip, no third-party request from the browser).
// Forwarding through Vercel would make Umami geolocate every visitor
// to the hosting infrastructure instead of the visitor, so the real
// visitor IP from x-forwarded-for is injected into the payload —
// the same pattern that fixed geolocation on academievoortransformatie.nl.

const UMAMI_COLLECTOR = "https://gateway.umami.is/api/send";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return new Response("Invalid JSON", { status: 400 });
  }

  const forwardedFor = request.headers.get("x-forwarded-for");
  const visitorIp = forwardedFor?.split(",")[0]?.trim();

  if (
    visitorIp &&
    body !== null &&
    typeof body === "object" &&
    "payload" in body &&
    body.payload !== null &&
    typeof body.payload === "object"
  ) {
    (body.payload as Record<string, unknown>).ip = visitorIp;
  }

  try {
    const upstream = await fetch(UMAMI_COLLECTOR, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": request.headers.get("user-agent") ?? "",
        ...(visitorIp ? { "x-forwarded-for": visitorIp } : {}),
      },
      body: JSON.stringify(body),
    });
    const text = await upstream.text();
    return new Response(text, {
      status: upstream.status,
      headers: {
        "Content-Type":
          upstream.headers.get("content-type") ?? "application/json",
      },
    });
  } catch {
    // Analytics down must never surface as a site error.
    return new Response(null, { status: 204 });
  }
}
