import type { NextConfig } from "next";

const AUTH_API_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://lab09-stock-springboot.onrender.com";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
    // O Render pode demorar para "acordar" o servidor
    proxyTimeout: 60_000,
  },
  async rewrites() {
    return [
      { source: "/auth/:path*", destination: `${AUTH_API_URL}/auth/:path*` },
      { source: "/users/:path*", destination: `${AUTH_API_URL}/users/:path*` },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
