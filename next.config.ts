import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Expose API_URL to browser bundles (Client Components) without requiring NEXT_PUBLIC_.
  env: {
    API_URL: process.env.API_URL ?? "",
  },
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
