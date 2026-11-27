import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Link-preview images (opengraph-image.tsx) read photos from /public at render time.
  outputFileTracingIncludes: {
    "/opengraph-image": ["./public/images/**/*", "./public/new_images/**/*", "./src/assets/fonts/*"],
    "/products/*/opengraph-image": ["./public/images/**/*", "./public/new_images/**/*", "./src/assets/fonts/*"],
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
