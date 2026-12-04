import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/higgsfield-library/showcase/restaurant",
  images: { unoptimized: true },
};

export default nextConfig;
