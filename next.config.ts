import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // dev-only badge: keep it clear of the floating back-to-top button (bottom-left in RTL)
  devIndicators: { position: "bottom-right" },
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
