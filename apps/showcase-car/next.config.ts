import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/higgsfield-library/showcase/car",
  images: { unoptimized: true },
};

export default nextConfig;
