import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // 60 is used for full-bleed photography: AVIF at 60 holds up well and keeps
    // the page light on slower mobile connections.
    qualities: [60, 75],
    // Fewer sizes, so a visitor is more likely to get one that is already made.
    deviceSizes: [640, 828, 1200, 1920, 2560],
  },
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
