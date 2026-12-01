import { VisitorAnalytics } from "@/components/visitor-analytics"
import type React from "react"
import type { Metadata } from "next"

import { Analytics } from "@vercel/analytics/next"
import { Geist, Geist_Mono, Caveat } from "next/font/google"
import { absoluteUrl, siteConfig } from "@/lib/site-config"
import Navigation from "@/components/navigation"
import { ScrollReveal } from "@/components/motion/ScrollReveal"
import "./globals.css"

// Below-the-fold elements that fade/slide in on scroll (applied after hydration).
const revealSelectors = [
  ".section-heading",
  ".about-intro > p",
  ".about-stats",
  ".about-services > article",
  ".featured-carousel",
  ".skill-services > div",
  ".education-item",
  ".contact-section",
  ".case-study section",
  ".catalog-grid > li",
]

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" })
const caveat = Caveat({ subsets: ["latin"], variable: "--font-caveat" })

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
    "Applied AI Engineer",
    "AI Agents",
    "Workflow Automation",
    "Document AI",
    "OCR",
    "RAG",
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
    <html lang="en">
      <body
        className={`${geist.variable} ${caveat.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <Navigation />
        <VisitorAnalytics>{children}</VisitorAnalytics>
        <ScrollReveal selectors={revealSelectors} />
        <Analytics />
      </body>
    </html>
  )
}
