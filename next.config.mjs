import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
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
