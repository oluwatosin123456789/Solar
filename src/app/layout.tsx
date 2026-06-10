import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const outfit = Outfit({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "Uwana Energy — Solar Installation & Battery Storage in Lagos, Nigeria",
  description:
    "Lagos's trusted solar energy company. 7+ years, 50+ installations. Residential, commercial & industrial solar panels + battery storage. Get a free quote today.",
  keywords: [
    "solar energy Lagos",
    "solar panel installation Nigeria",
    "solar company Ikoyi",
    "battery storage Lagos",
    "renewable energy Nigeria",
  ],
  metadataBase: new URL("https://uwanaenergy.com"),
  openGraph: {
    title: "Uwana Energy — Engineered Solar Infrastructure.",
    description:
      "Precision-engineered energy systems designed to stabilize operational costs and eliminate grid dependency.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body>{children}</body>
    </html>
  );
}
