import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Needed in some Windows environments where spawning child processes is restricted.
    // Allows Next.js to use worker_threads for type checking and other build workers.
    workerThreads: true,
    // Turbopack's dev filesystem cache can hit concurrent write errors on some
    // Windows setups, so we keep dev stable by turning it off.
    turbopackFileSystemCacheForDev: false,
  },
};

export default nextConfig;
