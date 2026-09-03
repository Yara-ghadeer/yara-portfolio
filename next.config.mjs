import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // WebP only. AVIF encoding of the larger case-study PNGs (2000px+) stalls the
  // dev optimiser for minutes at a time; WebP encodes in well under a second
  // for the same file, at a size difference that does not show on these screens.
  images: { formats: ["image/webp"] },
  // Pin the workspace root so Turbopack doesn't walk up into the home directory.
  turbopack: { root: __dirname },

  async redirects() {
    return [
      // The Gravii case study was published at /strada before the product name
      // was settled. Keep the old URL working.
      { source: "/strada", destination: "/gravii", permanent: true },
    ];
  },
};

export default nextConfig;
