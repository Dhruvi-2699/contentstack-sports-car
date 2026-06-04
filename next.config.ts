import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "azure-na-images.contentstack.com",
        pathname: "/v3/assets/**",
      },
    ],
  },
};

export default nextConfig;
