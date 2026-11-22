import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  experimental: {
    serverActions: {
      // gambar kop/cap maks 2 MB + overhead multipart
      bodySizeLimit: "3mb",
    },
  },
};

export default nextConfig;
