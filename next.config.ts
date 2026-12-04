import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Vercel Hobby plan charges for /_next/image optimization requests.
  // Serve the already-right-sized local files directly instead.
  images: {
    unoptimized: true,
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