import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/site-config";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const title = `${siteConfig.productTitle} — ${siteConfig.productSubtitle}`;
const description =
  "A practical 486-page guide that helps students understand, organise, recall and revise what they study — with 50 memory techniques, a 7-step memory system and 6 bonus study resources. For CBSE, ICSE, JEE, NEET and UPSC students.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title,
  description,
  applicationName: siteConfig.brandName,
  keywords: [
    "memory techniques for students",
    "active recall",
    "spaced repetition",
    "how to remember what you study",
    "memory palace",
    "revision techniques",
    "exam preparation",
    "CBSE",
    "JEE",
    "NEET",
    "UPSC",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: siteConfig.brandName,
    title,
    description,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#101A2C",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body>{children}</body>
    </html>
  );
}
