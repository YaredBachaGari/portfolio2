import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
  async redirects() {
    // Keep links to the old portfolio's contact route working.
    return [{ source: "/contactme", destination: "/contact", permanent: true }];
  },
};

export default nextConfig;
