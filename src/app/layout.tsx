import type { Metadata } from "next";
import { headingFont, uiFont, bodyFont } from "@/styles/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Here Comes The Pain",
  description: "Official Website",
};

import { Navbar } from "@/components/layout/Navbar";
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
        <AgeGate />
        <UIProvider>
          <Navbar />
          {children}
        </UIProvider>
      </body>
    </html>
  );
}
