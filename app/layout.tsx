import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Header } from "@/components/header"
import { ScrollToTop } from "@/components/scroll-to-top"
// import { MouseParticles } from "@/components/mouse-particles" // Removed for performance

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "SempCloud - Secure, Fast, and Scalable Hosting",
  description: "The best performance at your fingertips.",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`flex flex-col min-h-screen bg-black text-white overflow-x-hidden font-sans ${inter.className}`}>
        {/* Enhanced Animated Background */}
        <div className="fixed inset-0 z-0">
          {/* Animated orbs (reduced for performance and made responsive) */}
          <div
            className="absolute w-[24vw] h-[24vw] rounded-full opacity-15 blur-3xl animate-pulse primary-blue-gradient"
            style={{ left: "10%", top: "20%", animationDuration: "6s" }}
          ></div>
          <div
            className="absolute w-[20vw] h-[20vw] rounded-full opacity-15 blur-3xl animate-pulse primary-blue-gradient"
            style={{ right: "15%", bottom: "25%", animationDuration: "8s", animationDelay: "2s" }}
          ></div>
          {/* Grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(147, 51, 234, 0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(147, 51, 234, 0.4) 1px, transparent 1px)",
              backgroundSize: "50px 50px",
            }}
          ></div>
        </div>
        <Header />
        <main className="relative z-10 glass-morphism flex-grow">{children}</main> {/* Added flex-grow */}
        <ScrollToTop />
        {/* <MouseParticles /> Removed for performance */}
      </body>
    </html>
  )
}
