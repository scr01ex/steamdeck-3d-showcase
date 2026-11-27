import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { AnalyticsProvider } from "@/components/analytics/AnalyticsProvider";
import "./globals.css";

const gaId = process.env.NEXT_PUBLIC_GA_ID;

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://3deck.dev";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Steam Deck OLED - Interactive 3D Showcase",
  url: siteUrl,
  applicationCategory: "MultimediaApplication",
  operatingSystem: "Any",
  browserRequirements: "Requires WebGL2",
  description:
    'Explore the Steam Deck OLED in real-time 3D. Compare the 7.4" 90Hz HDR OLED display against LCD, spin through 120 verified games in a 3D ring, and inspect internal hardware specs.',
  author: {
    "@type": "Person",
    name: "Maksim Yaletski",
    url: "https://github.com/scr01ex",
  },
  image: `${siteUrl}/og-image.png?v=2`,
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Steam Deck OLED - Interactive 3D Showcase",
    template: "%s | Steam Deck OLED Showcase",
  },
  description: "Explore the Steam Deck OLED in real-time 3D. 7.4\" 90Hz HDR display, custom 6nm AMD APU, and up to 12 hours of battery life.",
  keywords: [
    "Steam Deck",
    "Steam Deck OLED",
    "Valve",
    "3D Showcase",
    "WebGL",
    "Three.js",
    "Gaming Handheld",
    "HDR OLED",
    "SteamOS",
    "Hardware Teardown",
  ],
  authors: [{ name: "Maksim Yaletski" }],
  creator: "Maksim Yaletski",
  publisher: "Maksim Yaletski",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Steam Deck OLED - Interactive 3D Showcase",
    description: "Explore the Steam Deck OLED in real-time 3D. 7.4\" 90Hz HDR display, custom 6nm AMD APU, and up to 12 hours of battery life.",
    url: siteUrl,
    siteName: "Steam Deck OLED Showcase",
    images: [
      {
        url: `${siteUrl}/og-image.png?v=2`,
        secureUrl: `${siteUrl}/og-image.png?v=2`,
        width: 1200,
        height: 630,
        alt: "Steam Deck OLED Interactive 3D Showcase",
        type: "image/png",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Steam Deck OLED - Interactive 3D Showcase",
    description: "Explore the Steam Deck OLED in real-time 3D. 7.4\" 90Hz HDR display, custom 6nm AMD APU, and up to 12 hours of battery life.",
    images: [`${siteUrl}/og-image.png?v=2`],
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/icon.svg?v=9", type: "image/svg+xml" },
      { url: "/favicon-48x48.png?v=9", sizes: "48x48", type: "image/png" },
      { url: "/favicon-96x96.png?v=9", sizes: "96x96", type: "image/png" },
      { url: "/icon-192x192.png?v=9", sizes: "192x192", type: "image/png" },
      { url: "/favicon-32x32.png?v=9", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png?v=9", sizes: "16x16", type: "image/png" },
      { url: "/favicon.ico?v=9", sizes: "48x48 32x32 16x16" },
    ],
    apple: [
      { url: "/apple-touch-icon.png?v=9", sizes: "180x180", type: "image/png" },
    ],
    shortcut: ["/favicon.ico?v=9"],
    other: [
      { rel: "mask-icon", url: "/safari-pinned-tab.svg?v=9", color: "#FF5A36" },
    ],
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
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link
          rel="mask-icon"
          href="/safari-pinned-tab.svg?v=9"
          color="#FF5A36"
        />
        <link
          rel="preload"
          href="/fonts/ABCWhyteVariable.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <AnalyticsProvider />
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}', {
                  page_path: window.location.pathname,
                });
              `}
            </Script>
          </>
        )}
        {children}
      </body>
    </html>
  );
}
