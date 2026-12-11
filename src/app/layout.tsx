import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import "./redesign.css";

const sans = Geist({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif", display: "swap" });
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.raghav.works";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Raghav Jindal — Backend & AI Product Engineer", template: "%s · Raghav Jindal" },
  description: "Backend-first product engineer building AI voice agents, payment systems, and useful software. Explore the work, the systems, and the thinking behind them.",
  openGraph: { type: "website", locale: "en_IN", siteName: "Raghav Jindal", title: "Raghav Jindal — Software for the real world", description: "AI agents. Payment systems. Products built from the first idea through production." },
  twitter: { card: "summary_large_image", creator: "@hibernuts" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><head><link rel="describedby" href="/llms.txt"/></head><body className={`${sans.variable} ${mono.variable} ${serif.variable}`}><a className="skip-link" href="#main">Skip to content</a>{children}<Script src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token":"7ac7db2de21c4764a74e98181103f04b","spa":true}'/></body></html>;
}
