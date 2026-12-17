import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // Tailwind v4 runs as a Turbopack loader for every CSS file.
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    // Batch and crop images come from ImgBB, Google avatars, or this site's own /images (absolute URLs).
    remotePatterns: [
      { protocol: "https", hostname: "**" },
      { protocol: "http", hostname: "localhost" },
    ],
  },
}

export default nextConfig
