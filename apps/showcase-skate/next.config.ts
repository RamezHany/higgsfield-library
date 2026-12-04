import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/higgsfield-library/showcase/skate",
  images: { unoptimized: true },
};

export default nextConfig;
