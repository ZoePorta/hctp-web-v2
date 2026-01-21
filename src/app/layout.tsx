import type { Metadata } from "next";
import { cinzel, novaCut, inter } from "@/styles/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Here Comes The Pain",
  description: "Official Website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${cinzel.variable} ${novaCut.variable} ${inter.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
