import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      // Umami tracker through our own domain. Event collection goes
      // through src/app/stats/api/send/route.ts instead of a rewrite,
      // so the visitor IP can be forwarded for correct geolocation.
      {
        source: "/stats/script.js",
        destination: "https://cloud.umami.is/script.js",
      },
    ];
  },
};

export default nextConfig;
