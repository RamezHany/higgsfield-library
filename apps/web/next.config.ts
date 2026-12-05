import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/motion-commons",
  images: { unoptimized: true },
};

export default nextConfig;
