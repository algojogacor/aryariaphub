import type { Metadata, Viewport } from "next";
import { Fraunces, Onest } from "next/font/google";
import "./globals.css";

/* Display face: Fraunces (variable, with soft/wonk axes available) */
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

/* Body face: Onest */
const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "aryariap - products by one person",
  description:
    "A single page listing the products built by Arya Rizky Ardhi Pratama: ForUnair, KontrakPaham, GriyaLapor, and more. Working tools, made in Surabaya.",
  keywords: [
    "aryariap",
    "Arya Rizky Ardhi Pratama",
    "ForUnair",
    "KontrakPaham",
    "GriyaLapor",
    "indie developer",
    "Surabaya",
  ],
  authors: [{ name: "Arya Rizky Ardhi Pratama" }],
  openGraph: {
    title: "aryariap - products by one person",
    description:
      "One place to find every product built by Arya Rizky Ardhi Pratama. Working tools, made in Surabaya.",
    siteName: "aryariap",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#FAFAF7",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${fraunces.variable} ${onest.variable} font-body antialiased bg-base text-ink`}
      >
        {/* Without JS, scroll-reveal elements would stay hidden. Show them. */}
        <noscript>
          <style>{`.scroll-reveal-fallback{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
