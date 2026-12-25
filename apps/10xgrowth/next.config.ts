import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname, "../../"),
  transpilePackages: [
    "@platform/ui",
    "@platform/config",
    "@platform/tailwind-config",
  ],
  async redirects() {
    return [
      { source: "/e31", destination: "/e31-czar-secure-ai-appliance", permanent: true },
      { source: "/partner/e31", destination: "/e31-czar-secure-ai-appliance", permanent: true },
      { source: "/services/growth-studio", destination: "/studio", statusCode: 301 },
      // Retired login / community / chat routes
      ...[
        "/login", "/signup", "/forgot-password", "/reset-password",
        "/dashboard/:path*", "/profile", "/myprofile",
        "/community/:path*", "/jobs", "/problems", "/solutions", "/chat",
      ].map((source) => ({ source, destination: "/", permanent: true })),
    ];
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "10xgrowth.com" },
    ],
  },
};

export default nextConfig;
