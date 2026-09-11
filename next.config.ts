import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  outputFileTracingIncludes: {
    "/api/editions/old-seoul-on-screen/download": [
      "./output/pdf/old-seoul-on-screen-trip-edition-v1.0.pdf",
    ],
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "upload.wikimedia.org",
      },
    ],
  },
};

export default nextConfig;
