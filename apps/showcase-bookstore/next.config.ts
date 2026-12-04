import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/higgsfield-library/showcase/bookstore",
  images: { unoptimized: true },
};

export default nextConfig;
