import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/higgsfield-library/showcase/backpack",
  images: { unoptimized: true },
};

export default nextConfig;
