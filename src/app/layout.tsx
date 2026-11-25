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
  "Shah Import Export – global supplier of textile machinery spares, components and assemblies. India Shah Textile Spare & Tricord Global Private Limited.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Shah Import Export | Textile Machinery Spares & Components",
    template: "%s | Shah Import Export",
  },
  description,
  applicationName: "Shah Import Export",
  openGraph: {
    type: "website",
    siteName: "Shah Import Export",
    locale: "en_IN",
    title: "Shah Import Export | Textile Machinery Spares & Components",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Shah Import Export | Textile Machinery Spares & Components",
    description,
  },
  keywords: [
    "textile machinery spares",
    "projectile loom parts",
    "picking shoe",
    "brake lining",
    "projectile gripper",
    "Shah Import Export",
  ],
};

export const viewport: Viewport = {
  themeColor: "#0a1b2d",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFab />
      </body>
    </html>
  );
}
