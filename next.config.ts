import type { NextConfig } from "next";
import { devIndicatorServerState } from "next/dist/server/dev/dev-indicator-server-state";

const nextConfig: NextConfig = {
  images: {
    domains: ['ik.imagekit.io'],
  },
};

export default nextConfig;

devIndicator: false;