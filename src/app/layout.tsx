import type { Metadata, Viewport } from "next";
import { Fraunces, Onest } from "next/font/google";
import "./globals.css";

/* Display face: Fraunces (variable, optical sizing on for display cuts) */
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz"],
});

/* Body face: Onest */
const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aryariap.my.id"),
  /* No static `title` here: the document <title> is rendered by the page
     component so it can follow the language toggle. React owns it as part
     of the tree (React 19 hoists it into <head>), which means it cannot
     be clobbered by a static metadata title on re-renders. The server
     still emits the English title for crawlers. */
  description:
    "Arya Rizky Ardhi Pratama adalah product builder dari Surabaya dan mahasiswa Fakultas Hukum Universitas Airlangga (UNAIR) yang membangun legal tech dan produk web; ia juga menerima proyek freelance website untuk bisnis dan UMKM.",
  alternates: {
    canonical: "/",
    /* The hub is bilingual client-side; the Indonesian version is
       reachable (and shareable) through ?lang=id. */
    languages: {
      "en": "/",
      "id": "/?lang=id",
      "x-default": "/",
    },
  },
  keywords: [
    "aryariap",
    "Arya Rizky Ardhi Pratama",
    "Arya Rizky",
    "Arya UNAIR",
    "Arya Rizky UNAIR",
    "Arya developer",
    "Arya dev",
    "ForUnair",
    "KontrakPaham",
    "GriyaLapor",
    "indie developer",
    "Surabaya",
  ],
  authors: [{ name: "Arya Rizky Ardhi Pratama" }],
  openGraph: {
    title: "Arya Rizky Ardhi Pratama — Product Builder dari Surabaya",
    description:
      "One place to find every product built by Arya Rizky Ardhi Pratama. Working tools, made in Surabaya.",
    siteName: "aryariap",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "aryariap product hub: ForUnair, KontrakPaham, GriyaLapor, and VPN aryariap",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arya Rizky Ardhi Pratama — Product Builder dari Surabaya",
    description:
      "One place to find every product built by Arya Rizky Ardhi Pratama. Working tools, made in Surabaya.",
    images: ["/og-image.png"],
  },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  appleWebApp: {
    capable: true,
    title: "aryariap",
    statusBarStyle: "default",
  },
};

export const viewport: Viewport = {
  themeColor: "#FAFAF7",
  width: "device-width",
  initialScale: 1,
  /* Needed for env(safe-area-inset-*) to report real values when the
     hub runs as an installed PWA (footer + mobile CTA already account
     for the insets). */
  viewportFit: "cover",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: "Arya Rizky Ardhi Pratama",
      alternateName: ["aryariap", "Arya Rizky"],
      jobTitle: "Product Builder",
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: "Universitas Airlangga",
      },
      url: "https://portfolio.aryariap.my.id",
      email: "mailto:aryarizkyardhipratama@gmail.com",
      homeLocation: {
        "@type": "Place",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Surabaya",
          addressCountry: "ID",
        },
      },
      knowsAbout: ["Legal technology", "Law", "Web development", "Product building"],
      sameAs: [
        "https://portfolio.aryariap.my.id",
        "https://aryariap.my.id",
        "https://kontrakpaham.aryariap.my.id",
        "https://instagram.com/aryarizky04",
        "https://www.linkedin.com/in/aryarizkyardhipratama/",
        "https://github.com/algojogacor",
      ],
    },
    {
      "@type": "ItemList",
      name: "Products by aryariap",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          item: {
            "@type": "WebSite",
            name: "ForUnair",
            url: "https://unair.aryariap.my.id",
            description:
              "An app for UNAIR students for class schedules, assignments, campus info, and academic reminders.",
          },
        },
        {
          "@type": "ListItem",
          position: 2,
          item: {
            "@type": "WebSite",
            name: "KontrakPaham",
            url: "https://kontrakpaham.aryariap.my.id",
            description:
              "An AI-powered contract analysis tool that explains risky clauses in plain language.",
          },
        },
        {
          "@type": "ListItem",
          position: 3,
          item: {
            "@type": "WebSite",
            name: "GriyaLapor",
            url: "https://griyalapor.aryariap.my.id",
            description:
              "A bookkeeping app for PPOB agents: transactions, income tracking, and daily reports.",
          },
        },
        {
          "@type": "ListItem",
          position: 4,
          item: {
            "@type": "WebSite",
            name: "VPN aryariap",
            url: "https://vpn.aryariap.my.id",
            description:
              "A free WireGuard VPN, access by request.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&window.matchMedia("(prefers-color-scheme: dark)").matches)){document.documentElement.classList.add("dark")}}catch(e){}})()`,
          }}
        />
      </head>
      <body
        suppressHydrationWarning
        className={`${fraunces.variable} ${onest.variable} font-body antialiased bg-base text-ink`}
      >
        {/* Without JS, scroll-reveal elements would stay hidden. Show them. */}
        <noscript>
          <style>{`.scroll-reveal-fallback{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
        {children}
        <script
          type="application/ld+json"
          // Structured data is generated server-side from static constants
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
