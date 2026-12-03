import { Navbar } from "@/components/layout/Navbar";
import { introScript } from "@/components/providers/Intro";
import { Providers } from "@/components/providers/Providers";
import { site } from "@/content/site";
import { GoogleAnalytics } from "@next/third-parties/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap"
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap"
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-instrument-serif",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s | ${site.name}`
  },
  description: site.description,
  keywords: site.keywords,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: "/", types: { "text/markdown": "/llms.txt" } },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: "en_IN"
  },
  twitter: {
    card: "summary_large_image",
    site: site.twitter,
    creator: site.twitter,
    title: site.title,
    description: site.description
  },
  robots: { index: true, follow: true }
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark"
};

/** Without JavaScript: no intro, no hidden text. */
const noScriptStyles =
  "<style>[data-preloader]{display:none!important}[data-reveal]{transform:none!important;opacity:1!important}</style>";

export default function RootLayout({ children }: { children: ReactNode }) {
  const gaId = process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS;

  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <noscript dangerouslySetInnerHTML={{ __html: noScriptStyles }} />
      </head>
      <body className="font-sans">
        <a
          href="#main"
          className="sr-only fixed top-4 left-4 z-[110] rounded-full bg-accent px-4 py-3 text-label text-ink focus:not-sr-only"
        >
          Skip to content
        </a>
        <Providers>
          <Navbar />
          {children}
        </Providers>
        <div className="grain" aria-hidden="true" />
        {gaId && <GoogleAnalytics gaId={gaId} />}
        <SpeedInsights />
      </body>
    </html>
  );
}
