import type { Metadata, Viewport } from "next";
import { CookieConsent } from "@/components/ui/CookieConsent";
import { headingFont, uiFont, bodyFont } from "@/styles/fonts";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://hctp.band"),
  alternates: {
    canonical: "/",
  },
  title: "Here Comes The Pain | Official Site",
  description: "Official digital experience for Here Comes The Pain.",
  authors: [{ name: "Zoecodes", url: "https://zoecodes.me" }],
  openGraph: {
    title: "Here Comes The Pain | Official Site",
    description: "Official digital experience for Here Comes The Pain.",
    url: "https://hctp.band",
    siteName: "Here Comes The Pain",
    images: [
      {
        url: "https://res.cloudinary.com/dqybqjjof/image/upload/v1769452294/poster_qcykr9.png",
        width: 1200,
        height: 630,
        alt: "Here Comes The Pain - Official Digital Experience",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Here Comes The Pain | Official Site",
    description: "Official digital experience for Here Comes The Pain.",
    images: [
      "https://res.cloudinary.com/dqybqjjof/image/upload/v1769452294/poster_qcykr9.png",
    ],
    creator: "@zoecodes",
  },
};

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { UIProvider } from "@/context/UIContext";
import { AgeGate } from "@/components/ui/AgeGate";
import { JsonLd } from "@/components/ui/JsonLd";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${headingFont.variable} ${uiFont.variable} ${bodyFont.variable}`}
      >
        <CookieConsent />
        <AgeGate />
        <JsonLd />
        <UIProvider>
          <Navbar />
          {children}
          <Footer />
        </UIProvider>
      </body>
    </html>
  );
}
