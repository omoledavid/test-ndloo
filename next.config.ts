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
        hostname: "stage-banizen.s3.amazonaws.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
