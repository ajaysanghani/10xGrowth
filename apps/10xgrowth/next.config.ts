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
      { source: "/Happy-Ajay", destination: "/Ajay-Sanghani", permanent: true },
      { source: "/Happy-Ajay-Growth-Systems", destination: "/Ajay-Sanghani-Growth-Systems", permanent: true },
      // Retired login / community / chat routes
      ...[
        "/login", "/signup", "/forgot-password", "/reset-password",
        "/dashboard/:path*", "/profile", "/myprofile",
        "/community/:path*", "/jobs", "/problems", "/solutions", "/chat",
      ].map((source) => ({ source, destination: "/", permanent: true })),
    ];
  },
};

export default nextConfig;
