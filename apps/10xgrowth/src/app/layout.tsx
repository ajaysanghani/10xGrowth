import React from "react";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import Script from "next/script";
import { SharedFooter } from "@sasarjan/web-core";
import "@sasarjan/web-core/styles.css"; // before the site's own CSS
import "./globals.css";
import { AppProviders } from "@/components/AppProviders";
import { site } from "../../site.config";
import { defaultShareImage } from "@/lib/page-metadata";
import { SITE_DESCRIPTION } from "@/content/shared";

// Anek Latin by Ek Type, Mumbai (open licence, see src/fonts). One variable file
// covers every weight and width; used through --font-body and --font-display in
// globals.css. The file holds Latin letters, common punctuation and the rupee sign.
const anek = localFont({
  src: "../fonts/AnekLatin.woff2",
  weight: "400 700",
  declarations: [{ prop: "font-stretch", value: "100% 115%" }],
  variable: "--font-anek",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#202c78",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://10xgrowth.com"),
  title: {
    default: "10xGrowth: Experts, Systems and AI Agents for Your Team",
    template: "%s | 10xGrowth",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "business growth partner India",
    "fractional experts",
    "AI agents for business",
    "Zoho implementation",
    "WhatsApp automation",
    "studio on demand",
    "performance marketing",
    "innovation consulting",
  ],
  authors: [{ name: "10xGrowth" }],
  creator: "10xGrowth",
  openGraph: {
    siteName: "10xGrowth",
    type: "website",
    locale: "en_IN",
    url: "https://10xgrowth.com",
    title: "Grow with the team you have. We bring the rest.",
    description: SITE_DESCRIPTION,
    images: [defaultShareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Grow with the team you have. We bring the rest.",
    description: SITE_DESCRIPTION,
    images: [defaultShareImage.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={anek.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-LLPPZYY1SV"
          strategy="afterInteractive"
        />
        <Script id="google-analytics-10xgrowth" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-LLPPZYY1SV');
          `}
        </Script>
        <Script id="microsoft-clarity-10xgrowth" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "zypg4ky0kg");
          `}
        </Script>
      </head>
      <body className="overflow-x-clip" suppressHydrationWarning>
        <AppProviders>
          {children}
          {/* Shared SaSarjan ecosystem band, rendered on the server below each page's own footer. */}
          <SharedFooter site={site} variant="band" linkComponent={Link} />
        </AppProviders>
      </body>
    </html>
  );
}

