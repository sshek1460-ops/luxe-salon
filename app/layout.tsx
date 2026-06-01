import type { Metadata } from "next"
import { Playfair_Display, Inter } from "next/font/google"
import "./globals.css"
import ScrollProgress from "@/components/ScrollProgress"

const display = Playfair_Display({ subsets: ["latin"], variable: "--font-display", display: "swap" })
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" })

export const metadata: Metadata = {
  title: "LUXE SALON | Pune's Premier Beauty Destination",
  description: "Premium salon services in Pune — hair, makeup, skincare, and bridal. Experience luxury.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <ScrollProgress />
        {children}
      </body>
    </html>
  )
}
