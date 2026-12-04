import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/higgsfield-library/showcase/running",
  images: { unoptimized: true },
};

export default nextConfig;
