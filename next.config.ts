import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "dev-api.ndloo.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "api.ndloo.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "stage-banizen.s3.amazonaws.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
  // 👇 force webpack instead of turbopack
  experimental: {
    turbo: {
      rules: {}, // disables turbopack for now
    },
  },
};

export default nextConfig;
