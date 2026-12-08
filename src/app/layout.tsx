import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import CreatorCredit from "@/components/CreatorCredit";

const GTM_ID = "GTM-NNFX4D9F";
const GA_TAG_ID = "GTM-W7T2Q9TR";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://recap-ly.vercel.app"),

  title: {
    default: "Recaply — Your Year, Replayed",
    template: "%s | Recaply",
  },

  description:
    "Your digital year, replayed. Discover your yearly stats, achievements, streaks and highlights across GitHub, LeetCode and more.",

  applicationName: "Recaply",

  keywords: [
    "Recaply",
    "year in review",
    "yearly recap",
    "GitHub recap",
    "LeetCode recap",
    "developer statistics",
    "coding achievements",
    "coding journey",
  ],

  authors: [{ name: "Recaply" }],
  creator: "Recaply",

  openGraph: {
    type: "website",
    siteName: "Recaply",
    title: "Recaply — Your Year, Replayed",
    description:
      "Your digital year, replayed. Discover your yearly stats, achievements, streaks and highlights across GitHub, LeetCode and more.",
    url: "https://recap-ly.vercel.app",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Recaply — Your Year, Replayed",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Recaply — Your Year, Replayed",
    description:
      "Your digital year, replayed. Discover your yearly stats, achievements, streaks and highlights across GitHub, LeetCode and more.",
    images: ["/opengraph-image"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  verification: {
    google: "GhtSs3z27IAUGukWh38CcKxeUUO_o_y9OCRaozedRUg",
  },

  other: {
    "msvalidate.01": "5BDA7303E56E77ABAC146B77B6B88FA1",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <Script
          id="google-tag-manager"
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
        />

        <Script
          id="google-tag-manager"
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtm.js?id=${GA_TAG_ID}`}
        />

        <Script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-W7T2Q9TR"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
          window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
              `}
        </Script>
      </head>

      <body className="min-h-full flex flex-col">
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>

        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GA_TAG_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>

        {children}

        <CreatorCredit />
      </body>
    </html>
  );
}
