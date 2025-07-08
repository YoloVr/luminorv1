import type React from "react"
import type { Metadata } from "next"
import { Poppins, Playfair_Display, Noto_Sans_Arabic, Amiri } from "next/font/google"
import "./globals.css"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-playfair",
  display: "swap",
})

const notoSansArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-sans-arabic",
  display: "swap",
})

const amiri = Amiri({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-amiri",
  display: "swap",
})

export const metadata: Metadata = {
  title: "LUMINOIR - Gold is Dead. Meet Eternal Brilliance.",
  description:
    "Ultra-premium stainless steel jewelry that outshines, outlasts, and outperforms traditional gold. Hypoallergenic, waterproof, and eternally brilliant. Experience the future of luxury.",
  keywords:
    "luxury jewelry, stainless steel jewelry, premium accessories, hypoallergenic jewelry, waterproof jewelry, LUMINOIR, gold alternative, eternal brilliance, ultra-premium",
  authors: [{ name: "LUMINOIR" }],
  creator: "LUMINOIR",
  publisher: "LUMINOIR",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://luminoir.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "LUMINOIR - Gold is Dead. Meet Eternal Brilliance.",
    description: "Ultra-premium stainless steel jewelry that outshines, outlasts, and outperforms traditional gold.",
    type: "website",
    locale: "en_US",
    url: "https://luminoir.com",
    siteName: "LUMINOIR",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "LUMINOIR - Ultra-Premium Stainless Steel Jewelry",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LUMINOIR - Gold is Dead. Meet Eternal Brilliance.",
    description: "Ultra-premium stainless steel jewelry that outshines, outlasts, and outperforms traditional gold.",
    images: ["/twitter-image.jpg"],
    creator: "@luminoir",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${poppins.variable} ${playfair.variable} ${notoSansArabic.variable} ${amiri.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#000000" />
        <meta name="color-scheme" content="dark" />
        <meta name="google-translate-customization" content="your-customization-id" />
        <meta name="google-site-verification" content="your-verification-code" />
        <link rel="preconnect" href="https://translate.googleapis.com" />
      </head>
      <body className={`${poppins.className} antialiased`}>{children}</body>
    </html>
  )
}
