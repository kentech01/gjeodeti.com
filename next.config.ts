import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static files for Cloudflare Pages.
  output: "export",
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
