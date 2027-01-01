import { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import { GoogleTagManager } from "@next/third-parties/google";
import {
  Anton,
  Bodoni_Moda,
  DM_Sans,
  JetBrains_Mono,
  Montserrat,
} from "next/font/google";
import Script from "next/script";
import { Footer } from "@/components/Footer";
import { MotionProvider } from "@/components/MotionProvider";
import { Navbar } from "@/components/Navbar";
import { NavigationProgress } from "@/components/NavigationProgress";
import { siteConfig } from "@/config/site";
import { buildRootJsonLdGraph, DEFAULT_OG_IMAGE } from "@/lib/seo";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["800", "900"],
  style: ["normal", "italic"],
  variable: "--font-nirman-black",
  display: "swap",
});

const bodoniModa = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["italic"],
  variable: "--font-bodoni-moda",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#130c08",
  width: "device-width",
  initialScale: 1,
};

const gscVerificationToken = process.env.NEXT_PUBLIC_GSC_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "Nirman Studio | Business Website Development & Creative Agency",
    template: "%s | Nirman Studio",
  },
  description: siteConfig.description,
  keywords: [
    "Nirman Studio",
    "Business Website Development",
    "Landing Page Design Services",
    "Ecommerce Website Development",
    "Website Redesign Services",
    "Instagram Management for Businesses",
    "Facebook Marketing Services",
    "Website Development India",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.siteUrl }],
  creator: siteConfig.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.siteUrl,
    siteName: siteConfig.name,
    title: "Nirman Studio | Business Website Development & Creative Agency",
    description: siteConfig.description,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Nirman Studio — Business Website Development & Social Creative Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nirman Studio | Business Website Development & Creative Agency",
    description: siteConfig.description,
    images: [DEFAULT_OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
  },
  ...(gscVerificationToken
    ? {
        verification: {
          google: gscVerificationToken,
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID;
  const shouldLoadGtm = process.env.NODE_ENV === "production" && Boolean(gtmId);
  const rootJsonLd = buildRootJsonLdGraph();

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${dmSans.variable} ${anton.variable} ${jetbrainsMono.variable} ${montserrat.variable} ${bodoniModa.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#130c08] text-[#f7f5f0] antialiased"
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-[#ff633e] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#130c08]"
        >
          Skip to main content
        </a>

        <MotionProvider>
          <Suspense fallback={null}>
            <NavigationProgress />
          </Suspense>

          <Navbar />

          <main id="main-content">{children}</main>

          <Footer />
        </MotionProvider>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(rootJsonLd) }}
        />

        {shouldLoadGtm && gtmId ? <GoogleTagManager gtmId={gtmId} /> : null}

        {gaId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaId}');`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
