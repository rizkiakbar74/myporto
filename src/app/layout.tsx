import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Barlow, Sofia_Sans_Extra_Condensed } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";

const sofia = Sofia_Sans_Extra_Condensed({
  subsets: ["latin"],
  weight: ["200", "400"],
  variable: "--font-sofia",
  display: "swap",
});

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["300", "400"],
  variable: "--font-barlow",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rizkiakbar74.Dev — Portfolio",
  description:
    "Personal portfolio of Muhammad Rizki Akbar, Staff Programmer & IT Operation at Pusat Data Sistem Informasi, Institut Teknologi Indonesia.",
  keywords: [
    "Muhammad Rizki Akbar",
    "Rizkiakbar74",
    "portfolio",
    "web developer",
    "staff programmer",
    "IT operation",
    "Institut Teknologi Indonesia",
  ],
  authors: [{ name: "Muhammad Rizki Akbar" }],
  openGraph: {
    title: "Rizkiakbar74.Dev — Portfolio",
    description:
      "A cinematic personal portfolio featuring profile, experience, projects, skills, gallery, and professional contact links.",
    type: "website",
    locale: "en_US",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1a1614",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${sofia.variable} ${barlow.variable}`} suppressHydrationWarning>
      <head>
        {/* Marks the document as scripted before first paint, so the intro curtain only shows when it can also leave. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
