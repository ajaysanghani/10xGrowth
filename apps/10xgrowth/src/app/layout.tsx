import React from "react";
import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";
import Link from "next/link";
import Script from "next/script";
import { SharedFooter } from "@sasarjan/web-core";
import "@sasarjan/web-core/styles.css"; // before the site's own CSS
import "./globals.css";
import { AppProviders } from "@/components/AppProviders";
import { site } from "../../site.config";
import { defaultShareImage } from "@/lib/page-metadata";

// Self-hosted by Next.js; used through --font-body and --font-display in globals.css.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://10xgrowth.com"),
  title: {
    default: "10xGrowth | Business Growth Acceleration, Consulting & Execution Services",
    template: "%s | 10xGrowth",
  },
  description:
    "10xGrowth Studio: one Lead Accelerator, four studios and 25 experts. Trusted by 50 clients. Start with a free Discovery Meet.",
  keywords: [
    "business growth consulting",
    "growth acceleration",
    "business strategy",
    "innovation consulting",
    "execution services",
    "digital transformation",
    "performance marketing",
    "business operating system",
  ],
  authors: [{ name: "10xGrowth" }],
  creator: "10xGrowth",
  openGraph: {
    siteName: "10xGrowth",
    type: "website",
    locale: "en_IN",
    url: "https://10xgrowth.com",
    title: "10xGrowth | Business Growth Acceleration, Consulting & Execution Services",
    description:
      "One Lead Accelerator, four studios and 25 experts. Trusted by 50 clients. Start with a free Discovery Meet.",
    images: [defaultShareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "10xGrowth | Business Growth Acceleration, Consulting & Execution Services",
    description:
      "One Lead Accelerator, four studios and 25 experts. Trusted by 50 clients. Start with a free Discovery Meet.",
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
    <html lang="en" className={`${inter.variable} ${poppins.variable}`} suppressHydrationWarning>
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

