import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "dev-api.ndloo.com",
        port: "",
        pathname: "/storage/**",
      },
    ],
  },
};

export default nextConfig;
