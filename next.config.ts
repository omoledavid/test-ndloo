import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "dev-api.ndloo.com",
        port: "", // leave empty unless you have a custom port
        pathname: "/storage/uploads/**", // match your image path
      },
    ],
  },
};

export default nextConfig;
