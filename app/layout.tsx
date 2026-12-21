import type { Metadata, Viewport } from "next"
import { DM_Sans, Fraunces } from "next/font/google"
import type { ReactNode } from "react"

import { Footer } from "@/components/Footer"
import { Header } from "@/components/Header"
import {
  brandColors,
  businessName,
  siteDescription,
  siteTitle,
  website,
} from "@/globals/globals.const"

import "./index.css"

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-fraunces",
})

const dmSans = DM_Sans({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-dm-sans",
})

const brandColorVariables = Object.entries(brandColors)
  .map(
    ([name, value]) =>
      `--brand-${name.replace(/[A-Z]/g, letter => `-${letter.toLowerCase()}`)}:${value}`
  )
  .join(";")

export const viewport: Viewport = {
  themeColor: brandColors.lilac,
  viewportFit: "cover",
}

export const metadata: Metadata = {
  metadataBase: new URL(website),
  title: {
    default: siteTitle,
    template: `%s | ${businessName}`,
  },
  description: siteDescription,
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "/",
    siteName: businessName,
    title: siteTitle,
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
}

type RootLayoutProps = Readonly<{
  children: ReactNode
}>

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en-GB"
      data-scroll-behavior="smooth"
      className={`${fraunces.variable} ${dmSans.variable}`}
    >
      <head>
        <style>{`:root{${brandColorVariables}}`}</style>
      </head>
      <body className="flex min-h-dvh flex-col">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}
