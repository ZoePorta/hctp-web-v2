import { Cinzel, Nova_Cut, Inter } from "next/font/google";

export const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  display: "swap",
});

export const novaCut = Nova_Cut({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-nova-cut",
  display: "swap",
});

export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
