import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

/**
 * Absolute site URL – link previews (WhatsApp, Facebook, LinkedIn…) need full image URLs.
 * Set NEXT_PUBLIC_SITE_URL to the live domain (e.g. https://shahimportexport.com).
 * On Vercel the production domain is picked up automatically.
 */
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

const description =
  "Shah Global Trade connects buyers with Indian product catalogues across textiles, food, agriculture, chemicals, machinery, healthcare and consumer goods.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Shah Global Trade | Multi-Sector Sourcing & Export",
    template: "%s | Shah Global Trade",
  },
  description,
  applicationName: "Shah Global Trade",
  openGraph: {
    type: "website",
    siteName: "Shah Global Trade",
    locale: "en_IN",
    title: "Shah Global Trade | Multi-Sector Sourcing & Export",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Shah Global Trade | Multi-Sector Sourcing & Export",
    description,
  },
  keywords: [
    "textile machinery spares",
    "Indian food export",
    "fresh vegetables",
    "agricultural inputs",
    "industrial chemicals",
    "Indian spices",
    "Shah Global Trade",
  ],
};

export const viewport: Viewport = {
  themeColor: "#0a1b2d",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans" suppressHydrationWarning>
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFab />
      </body>
    </html>
  );
}
