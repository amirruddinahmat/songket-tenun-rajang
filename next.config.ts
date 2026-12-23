import { readdirSync } from "node:fs";
import type { NextConfig } from "next";

/** Photographs present at start-up, so lib/media.ts knows which illustrations to replace. */
const photos = readdirSync("public/images/products").filter((f) => f.endsWith(".webp"));

/** GitHub Pages serves the site from a folder named after the repository. */
const basePath = "/songket-tenun-rajang";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath,
  trailingSlash: true,
  // BASE_PATH is for lib/asset.ts
  env: { PRODUCT_PHOTOS: photos.join(","), BASE_PATH: basePath },
  // no server to resize images
  images: { unoptimized: true },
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
