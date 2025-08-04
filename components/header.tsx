"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export function Header() {
  const [open, setOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        isScrolled ? "bg-black/50 backdrop-blur-lg glass-morphism" : "bg-transparent" // Applied glass-morphism here
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {" "}
        {/* Removed glass-morphism from this div */}
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center group cursor-pointer">
            <div className="relative">
              <div className="absolute -inset-3 primary-blue-gradient rounded-2xl blur-lg opacity-0 group-hover:opacity-60 transition-all duration-700"></div>
              <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-500 relative">
                SempCloud
              </span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center flex-grow justify-end">
            <nav className="flex items-center gap-8 flex-grow justify-center">
              <Link
                href="/features"
                className="text-white hover:text-blue-400 transition-colors duration-300 font-semibold"
              >
                Features
              </Link>
              <Link
                href="/plans"
                className="text-white hover:text-blue-400 transition-colors duration-300 font-semibold"
              >
                Pricing
              </Link>
              <Link
                href="/support"
                className="text-white hover:text-blue-400 transition-colors duration-300 font-semibold"
              >
                Support
              </Link>
              <Link
                href="/contact"
                className="text-white hover:text-blue-400 transition-colors duration-300 font-semibold"
              >
                Contact
              </Link>
            </nav>
            <div className="flex items-center gap-4 ml-6">
              <Link href="/start">
                <Button className="primary-blue-gradient px-8 py-3 rounded-xl font-bold text-white shadow-2xl hover:shadow-blue-500/30 transition-all duration-300 hover:scale-105 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-600"></div>
                  <span className="relative flex items-center gap-2 justify-center">Get Started</span>
                </Button>
              </Link>
            </div>
          </div>

          <div className="lg:hidden flex items-center">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setOpen(!open)}
              className="glass-morphism primary-blue-gradient p-2 rounded-lg shadow-lg hover:opacity-90 transition-all duration-300"
            >
              {open ? (
                <X className="h-6 w-6 text-white transition-transform duration-300 rotate-90" />
              ) : (
                <Menu className="h-6 w-6 text-white transition-transform duration-300" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {open && (
        <div className="lg:hidden absolute top-20 left-0 w-full bg-black/80 backdrop-blur-lg shadow-md transition-all duration-300 ease-in-out">
          <nav className="flex flex-col space-y-4 px-4 py-6">
            <Link
              href="/features"
              className="text-white hover:text-blue-400 transition-colors duration-300 font-semibold"
              onClick={() => setOpen(false)}
            >
              Features
            </Link>
            <Link
              href="/plans"
              className="text-white hover:text-blue-400 transition-colors duration-300 font-semibold"
              onClick={() => setOpen(false)}
            >
              Pricing
            </Link>
            <Link
              href="/support"
              className="text-white hover:text-blue-400 transition-colors duration-300 font-semibold"
              onClick={() => setOpen(false)}
            >
              Support
            </Link>
            <Link
              href="/contact"
              className="text-white hover:text-blue-400 transition-colors duration-300 font-semibold"
              onClick={() => setOpen(false)}
            >
              Contact
            </Link>
            <Link href="/start">
              <Button className="primary-blue-gradient px-8 py-3 rounded-xl font-bold text-white shadow-2xl hover:shadow-blue-500/30 transition-all duration-300 relative overflow-hidden group w-full">
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-600"></div>
                <span className="relative flex items-center gap-2 justify-center">Get Started</span>
              </Button>
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
