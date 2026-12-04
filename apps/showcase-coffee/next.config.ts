import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/higgsfield-library/showcase/coffee",
  images: { unoptimized: true },
};

export default nextConfig;
