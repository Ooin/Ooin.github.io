import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  distDir: "dist",
  // Allow opening the dev server from other devices on the local network
  allowedDevOrigins: ["192.168.*.*"],
};

export default nextConfig;
