import { readdirSync } from "node:fs";
import type { NextConfig } from "next";

/** Photographs present at start-up, so lib/media.ts knows which illustrations to replace. */
const photos = readdirSync("public/images/products").filter((f) => f.endsWith(".webp"));

const nextConfig: NextConfig = {
  env: { PRODUCT_PHOTOS: photos.join(",") },
  // 90 is for the look photographs, where fine thread shows compression
  images: { qualities: [75, 90] },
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
