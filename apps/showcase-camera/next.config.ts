import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/higgsfield-library/showcase/camera",
  images: { unoptimized: true },
};

export default nextConfig;
