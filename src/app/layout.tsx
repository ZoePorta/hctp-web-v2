import type { Metadata } from "next";
import { CookieConsent } from "@/components/ui/CookieConsent";
import { headingFont, uiFont, bodyFont } from "@/styles/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Here Comes The Pain",
  description: "Official Website",
};

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { UIProvider } from "@/context/UIContext";
import { AgeGate } from "@/components/ui/AgeGate";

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
        <UIProvider>
          <Navbar />
          {children}
          <Footer />
        </UIProvider>
      </body>
    </html>
  );
}
