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
      { source: "/webinars", destination: "/webinar", permanent: true },
      // Addresses had a date before each presenter got several sessions.
      { source: "/webinar/innovation-with-David-Wed-20-Jan-2027", destination: "/webinar/innovation-with-David", permanent: true },
      { source: "/webinar/branding-with-Lavanya-Thu-21-Jan-2027", destination: "/webinar/branding-with-Lavanya", permanent: true },
      { source: "/webinar-innovation-with-David-Wed-20-Jan-2027", destination: "/webinar/innovation-with-David", permanent: true },
      { source: "/webinar-branding-with-Lavanya-Thu-21-Jan-2027", destination: "/webinar/branding-with-Lavanya", permanent: true },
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
