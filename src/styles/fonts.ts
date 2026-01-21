import { Cinzel, Nova_Cut, Inter } from "next/font/google";

export const headingFont = Cinzel({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

export const uiFont = Nova_Cut({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-ui",
  display: "swap",
});

export const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});
