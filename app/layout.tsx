import { VisitorAnalytics } from "@/components/visitor-analytics"
import type React from "react"
import type { Metadata } from "next"

import { Analytics } from "@vercel/analytics/next"
import { DM_Sans, Manrope, Geist_Mono } from "next/font/google"
import { absoluteUrl, siteConfig } from "@/lib/site-config"
import { ScrollProgress } from "@/components/motion/ScrollProgress"
import { ScrollReveal } from "@/components/motion/ScrollReveal"
import "./globals.css"

// Below-the-fold elements that fade/slide in on scroll (applied after hydration).
const revealSelectors = [
  "main section h2",
  ".section-heading > p",
  ".about-services > div",
  ".selected-work article",
  ".experience-row",
  ".skill-services > div",
  ".education-item",
  ".contact-links > a",
  "[aria-labelledby=\"catalog-heading\"] ul.grid > li",
]

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
})

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" })

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
})

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: "%s | Ayoub Cherguelaine",
  },
  description: siteConfig.description,
  keywords: [
    "Document AI",
    "Document AI Engineer",
    "OCR",
    "RAG",
    "AI Agents",
    "Legal AI",
    "Trade Finance",
    "Arabic NLP",
    "FastAPI",
    "Next.js",
    "Portfolio",
  ],
  alternates: {
    canonical: absoluteUrl("/"),
  },
  openGraph: {
    type: "website",
    url: absoluteUrl("/"),
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [
      {
        url: absoluteUrl("/opengraph-image"),
        width: 1200,
        height: 630,
        alt: "Ayoub Cherguelaine portfolio preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [absoluteUrl("/twitter-image")],
  },
  icons: {
    icon: [
      { url: "/apple-icon.png?v=2", sizes: "180x180", type: "image/png" },
      { url: "/icon.svg?v=2", type: "image/svg+xml" },
      { url: "/favicon-32x32.png?v=2", sizes: "32x32", type: "image/png" },
    ],
    shortcut: "/favicon.ico?v=2",
    apple: [
      { url: "/apple-icon.png?v=2", sizes: "180x180", type: "image/png" },
    ],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${dmSans.variable} ${manrope.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <ScrollProgress />
        <VisitorAnalytics>{children}</VisitorAnalytics>
        <ScrollReveal selectors={revealSelectors} />
        <Analytics />
      </body>
    </html>
  )
}
