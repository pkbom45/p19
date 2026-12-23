import type { Metadata } from "next";
import localFont from "next/font/local";
import { League_Spartan, Noto_Sans_Thai, Poppins } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Script from "next/script";
import JsonLd from "@/components/JsonLd";
import {
  OG_IMAGE,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  organizationSchema,
  shoppingCenterSchema,
  websiteSchema,
} from "@/lib/seo";

const buffalo = localFont({
  src: "./fonts/Buffalo.otf",
  variable: "--font-buffalo",
});

const leagueSpartan = League_Spartan({
  subsets: ["latin", "vietnamese"],
  variable: "--font-league-spartan",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const notoSansThai = Noto_Sans_Thai({
  subsets: ["thai", "latin"],
  variable: "--font-noto-sans-thai",
  weight: ["300", "400", "500", "600", "700"],
});

const poppins = Poppins({
  subsets: ["latin", "latin-ext", "devanagari"],
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600", "700"],
});

const siteUrl = SITE_URL;
const siteName = SITE_NAME;
const defaultDescription = SITE_DESCRIPTION;

export const metadata: Metadata = {
  title: {
    default: siteName,
    template: `%s | P19 Avenue`,
  },
  description: defaultDescription,
  icons: [{ rel: "icon", url: "/favicon-p19.png" }],
  metadataBase: new URL(siteUrl),
  openGraph: {
    type: "website",
    locale: "th_TH",
    siteName,
    title: siteName,
    description: defaultDescription,
    images: [{ url: OG_IMAGE, width: OG_IMAGE_WIDTH, height: OG_IMAGE_HEIGHT, alt: "P19 Avenue" }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description: defaultDescription,
    images: [OG_IMAGE],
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
  keywords: [
    "P19 Avenue",
    "พุทธบูชา",
    "คอมมูนิตี้มอลล์",
    "The Neighborhood Mall",
    "ร้านค้าพุทธบูชา",
    "Cafe Amazon",
    "Li Hua",
    "Beyond",
    "Velaa",
    "Chaanin",
    "Curf Studio",
    "พระราม 2",
    "บางมด",
    "จอมทอง",
  ],
  other: {
    "geo.region": "TH-10",
    "geo.placename": "Bangkok",
    "geo.position": "13.6675;100.4667",
    "ICBM": "13.6675, 100.4667",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#687369",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="th"
      className={cn(
        "h-full",
        "antialiased",
        buffalo.variable,
        leagueSpartan.variable,
        notoSansThai.variable,
        poppins.variable,
        "font-sans",
      )}
    >
      <head>
        <meta name="theme-color" content="#687369" />
        <link rel="apple-touch-icon" href="/favicon-p19.png" />
        {/* Google tag (gtag.js) */}
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-2ZZPCR6012"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-2ZZPCR6012');
          `}
        </Script>
        {/* Google Tag Manager */}
        <Script
          id="google-tag-manager"
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-THK4BT4V"
          strategy="afterInteractive"
        />
        <Script id="gtm-datalayer-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
      </head>
      <body className="min-h-full flex flex-col">
        {/* JSON-LD ระดับเว็บ (ShoppingCenter / Organization / WebSite) — breadcrumb & FAQ ประกาศที่หน้าเพจ */}
        <JsonLd id="schema-shopping-center" data={shoppingCenterSchema()} />
        <JsonLd id="schema-organization" data={organizationSchema()} />
        <JsonLd id="schema-website" data={websiteSchema()} />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}