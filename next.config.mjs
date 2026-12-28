import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  turbopack: {
    // Keeps Next.js from picking a parent folder that has its own lockfile.
    root: dirname(fileURLToPath(import.meta.url)),
  },
};

export default nextConfig;
