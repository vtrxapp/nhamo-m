import type { NextConfig } from "next";

const config: NextConfig = {
  // This app lives beside an unrelated static site in the same repository.
  turbopack: { root: __dirname },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [55, 68],
    deviceSizes: [390, 640, 828, 1080, 1440, 1920, 2200],
    imageSizes: [96, 160, 256, 320],
  },
};

export default config;
