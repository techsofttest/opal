import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import {LayoutProvider} from "@/context/LayoutContext";
export const dynamic = "force-dynamic";
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://opallandscaping.com"
  ),
  title: "Opal Landscaping",
  description:
    "Opal Landscaping LLC — landscape design, construction, maintenance, irrigation and swimming pools in Dubai since 2007.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Gloock&family=Figtree:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap"
        />
        {/* Preload critical above-the-fold media */}
        <link rel="preload" as="image" href="/logo/logo-v2.png" />
        <link rel="preload" as="image" href="/img/pool-aerial.jpg" />
        <link rel="preload" as="image" href="/founder/founder.jpeg" />
      </head>
      <body>
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-MP8X7F62"
          strategy="afterInteractive"
        />
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
        <LayoutProvider>{children}</LayoutProvider>
      </body>
    </html>
  );
}
