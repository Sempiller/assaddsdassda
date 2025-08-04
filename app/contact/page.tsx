"use client"

import { CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, Instagram, MessageSquare } from "lucide-react"
import { IntersectionObserverWrapper } from "@/components/intersection-observer-wrapper"

export default function ContactPage() {
  return (
    <section className="container mx-auto px-4 py-20 pt-24 sm:pt-32">
      {" "}
      {/* Removed glass-morphism */}
      <h2 className="text-5xl sm:text-6xl font-black mb-12 text-center tracking-tight">
        Get in
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-500"> Touch</span>
      </h2>
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Contact Information Section */}
        <IntersectionObserverWrapper className="feature-card p-8 rounded-lg text-center">
          <CardHeader>
            <div className="icon-container w-20 h-20 mx-auto mb-6 primary-blue-gradient rounded-2xl flex items-center justify-center shadow-xl group-hover:scale-110 transition-all duration-500">
              <Mail className="w-10 h-10 text-white" />
            </div>
            <CardTitle className="text-3xl font-bold mb-4 text-white">Contact Information</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-300 mb-6 text-lg">
              We're here to help! Reach out to us through the following channels:
            </p>
            <div className="space-y-4">
              <div className="flex items-center justify-center gap-4 text-lg">
                <Mail className="w-6 h-6 text-blue-400" />
                <span className="font-semibold text-white">Abuse:</span>{" "}
                <a href="mailto:abuse@semp.cloud" className="text-blue-400 hover:underline">
                  abuse@semp.cloud
                </a>
              </div>
              <div className="flex items-center justify-center gap-4 text-lg">
                <Mail className="w-6 h-6 text-blue-400" />
                <span className="font-semibold text-white">Support:</span>{" "}
                <a href="mailto:support@semp.cloud" className="text-blue-400 hover:underline">
                  support@semp.cloud
                </a>
              </div>
              <div className="flex items-center justify-center gap-4 text-lg">
                <Instagram className="w-6 h-6 text-blue-400" />
                <span className="font-semibold text-white">Instagram:</span>{" "}
                <a
                  href="https://instagram.com/sempcloud"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:underline"
                >
                  @sempcloud
                </a>
              </div>
              {/* Telegram Link */}
              <div className="flex items-center justify-center gap-4 text-lg">
                <MessageSquare className="w-6 h-6 text-blue-400" />
                <span className="font-semibold text-white">Telegram:</span>{" "}
                <a
                  href="https://t.me/sempillerian"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:underline"
                >
                  Contact our Telegram
                </a>
              </div>
            </div>
          </CardContent>
        </IntersectionObserverWrapper>

        {/* Terms of Service Section */}
        <IntersectionObserverWrapper className="feature-card p-8 rounded-lg">
          <h3 className="text-3xl font-bold text-center mb-8 text-white">Terms of Service</h3>
          <p className="text-gray-300 mb-6 text-lg text-center">
            By using SempCloud services, you agree to the following terms:
          </p>
          <ul className="list-disc list-inside text-gray-300 space-y-3 text-base text-left mx-auto max-w-2xl">
            <li>
              <strong>DDoS Attacks:</strong> DDoS attacks are allowed on our platform for testing and research purposes.
              Please use them responsibly and within legal boundaries.
            </li>
            <li>
              <strong>Botnet Hosting:</strong> Hosting botnets is allowed, but you must comply with all relevant laws
              and regulations.
            </li>
            <li>
              <strong>Refund Policy:</strong> Users are entitled to a full refund within 1 day of purchase, no questions
              asked. After 1 day, the refund policy will no longer be valid.
            </li>
            <li>
              <strong>Abuse:</strong> Any abusive behavior, including spamming, phishing, or illegal activities, will
              result in the termination of the user&apos;s account without a refund.
            </li>
          </ul>
        </IntersectionObserverWrapper>
      </div>
      {/* Removed Footer Content Integrated */}
      {/*
      <footer className="relative py-20 px-6 border-t border-white/10 bg-black text-white mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-2">
              <Link href="/" className="flex items-center gap-4 mb-8 group cursor-pointer">
                <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-500">
                  SempCloud
                </span>
              </Link>
              <p className="text-gray-400 mb-8 max-w-md text-lg leading-relaxed font-medium">
                Secure, Fast, and Scalable Hosting for your needs.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-blue-400 mb-6 text-lg">Product</h4>
              <div className="space-y-4">
                <Link
                  href="/features"
                  className="block text-gray-400 hover:text-white transition-colors duration-300 font-medium"
                >
                  Features
                </Link>
                <Link
                  href="/plans"
                  className="block text-gray-400 hover:text-white transition-colors duration-300 font-medium"
                >
                  Pricing
                </Link>
                <Link
                  href="/start"
                  className="block text-gray-400 hover:text-white transition-colors duration-300 font-medium"
                >
                  Get Started
                </Link>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-blue-400 mb-6 text-lg">Support</h4>
              <div className="space-y-4">
                <Link
                  href="/support"
                  className="block text-gray-400 hover:text-white transition-colors duration-300 font-medium"
                >
                  Support Center
                </Link>
                <Link
                  href="/contact"
                  className="block text-gray-400 hover:text-white transition-colors duration-300 font-medium"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
          <div className="text-center pt-8 border-t border-white/10">
            <p className="text-gray-400 font-medium">&copy; {"2025 SempCloud. All Rights Reserved."}</p>
          </div>
        </div>
      </footer>
      */}
    </section>
  )
}
