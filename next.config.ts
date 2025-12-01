import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  basePath: '/RIDESYNC-LP',
  assetPrefix: '/RIDESYNC-LP',
};

export default nextConfig;
