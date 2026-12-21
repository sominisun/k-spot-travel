import type { NextConfig } from "next";
import { networkInterfaces } from "node:os";

const nextConfig: NextConfig = {
  agentRules: false,
  async redirects() {
    const legacyPaths = [
      "/guide/korea-travel-etiquette",
      "/guide/money-cards-tax-refund",
      "/guide/booking-restaurants-catchtable",
      "/food/gwangjang-bindaetteok-alley",
      "/shows/vincenzo",
      "/spots/jumunjin-breakwater",
      "/shows/twenty-five-twenty-one",
      "/spots/bukchon-hanok-village",
      "/guide/sim-esim-apps",
    ];
    return [
      ...legacyPaths.map((path) => ({
        source: path,
        destination: `/en${path}`,
        permanent: true,
      })),
      { source: "/zh/shows%E5%85%A8%E9%83%A8", destination: "/en/shows", permanent: true },
      { source: "/:locale(en|ko|ja|zh|zh-hant|es)/food/eulji-myeonok", destination: "/en/food", permanent: true },
      { source: "/food/eulji-myeonok", destination: "/en/food", permanent: true },
      { source: "/:locale(en|ko|ja|zh|zh-hant|es)/spots/yangjae-citizens-forest-station", destination: "/en/spots/seoul-forest-station", permanent: true },
      { source: "/spots/yangjae-citizens-forest-station", destination: "/en/spots/seoul-forest-station", permanent: true },
      { source: "/:locale(ko|ja|zh|zh-hant|es)/:path*", destination: "/en/:path*", permanent: true },
    ];
  },
  allowedDevOrigins: Object.values(networkInterfaces())
    .flatMap((addresses) => addresses ?? [])
    .filter((address) => address.family === "IPv4" && !address.internal)
    .map((address) => address.address),
  outputFileTracingIncludes: {
    "/api/editions/old-seoul-on-screen/checkout": [
      "./output/pdf/old-seoul-on-screen-trip-edition-v1.3-*.pdf",
    ],
    "/api/editions/old-seoul-on-screen/download": [
      "./output/pdf/old-seoul-on-screen-trip-edition-v1.3-*.pdf",
    ],
  },
  images: {
    // External macOS volumes can add AppleDouble files to the image disk cache.
    maximumDiskCacheSize: process.env.NODE_ENV === "development" ? 0 : undefined,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "upload.wikimedia.org",
      },
    ],
  },
};

export default nextConfig;
