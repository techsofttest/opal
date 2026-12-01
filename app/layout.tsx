import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { LayoutProvider, type LayoutResponse } from "@/context/LayoutContext";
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

async function getLayoutData(): Promise<LayoutResponse | null> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "");
  if (!baseUrl) return null;

  try {
    const res = await fetch(`${baseUrl}/layout`, { cache: "no-store" });
    if (!res.ok) return null;
    const data = (await res.json()) as LayoutResponse;
    return {
      service: data.service ?? [],
      address2: data.address2 ?? null,
      contact: data.contact ?? null,
    };
  } catch (error) {
    console.error("Server Layout Fetch Error:", error);
    return null;
  }
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const initialLayoutData = await getLayoutData();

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
          href="https://fonts.googleapis.com/css2?family=Caladea:ital,wght@0,400;0,700;1,400;1,700&family=Gloock&family=Figtree:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&family=Poppins:wght@400;500;600;700&display=swap"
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
        <LayoutProvider initialData={initialLayoutData}>{children}</LayoutProvider>
      </body>
    </html>
  );
}
