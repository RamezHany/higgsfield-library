import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/higgsfield-library/showcase/interior",
  images: { unoptimized: true },
};

export default nextConfig;
