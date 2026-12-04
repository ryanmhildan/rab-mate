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
      // gambar kop/cap maks 2 MB; dokumen impor RAB (PDF) maks 10 MB, plus overhead multipart
      bodySizeLimit: "11mb",
    },
  },
};

export default nextConfig;
