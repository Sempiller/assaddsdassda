import type React from "react"
import { Button } from "@/components/ui/button"
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { Shield, Network, Cloud, ArrowUp, Settings, Headset } from "lucide-react"
import { IntersectionObserverWrapper } from "@/components/intersection-observer-wrapper"

interface FeatureProps {
  icon: React.ElementType
  title: string
  description: string
}

const features: FeatureProps[] = [
  {
    icon: Shield,
    title: "Free DDoS Protection",
    description:
      "Get free DDoS protection with any purchase over $10! Keep your servers secure from malicious attacks.",
  },
  {
    icon: Network,
    title: "Free Proxy Protection",
    description:
      "Our cloud services come with free proxy protection, ensuring your data stays safe and anonymous online.",
  },
  {
    icon: Cloud,
    title: "Best Cloud Services",
    description:
      "Experience top-notch performance, uptime, and support with the best cloud infrastructure in the industry.",
  },
  {
    icon: ArrowUp,
    title: "Unlimited Scalability",
    description: "Easily scale your cloud resources as your needs grow. No limits on your virtual environment.",
  },
  {
    icon: Settings,
    title: "High-Performance VPS",
    description:
      "Get high-performance Virtual Private Servers (VPS) with the latest hardware for your cloud applications.",
  },
  {
    icon: Headset,
    title: "24/7 Support",
    description:
      "Our customer support team is available around the clock to ensure your experience is seamless and smooth.",
  },
]

export default function StartPage() {
  return (
    <section className="container mx-auto px-4 py-20 pt-24 sm:pt-32 text-center">
      {" "}
      {/* Removed glass-morphism */}
      <h2 className="text-5xl sm:text-6xl font-black mb-6 tracking-tight">
        Welcome to
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-500"> SempCloud</span>
      </h2>
      <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
        The only cloud that remains as the best cloud. Get started with powerful cloud services today!
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <IntersectionObserverWrapper key={index} className="feature-card p-6 rounded-lg text-center">
            <CardHeader>
              <div className="icon-container w-20 h-20 mx-auto mb-6 primary-blue-gradient rounded-2xl flex items-center justify-center shadow-xl group-hover:scale-110 transition-all duration-500">
                <feature.icon className="w-10 h-10 text-white" />
              </div>
              <CardTitle className="text-2xl font-bold mb-4 text-white">{feature.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-300 mb-4">{feature.description}</p>
            </CardContent>
          </IntersectionObserverWrapper>
        ))}
      </div>
      <Link href="/plans">
        <Button className="primary-blue-gradient text-white px-8 py-3 mt-12 rounded-lg hover:opacity-90 transition">
          Get Started Now
        </Button>
      </Link>
    </section>
  )
}
