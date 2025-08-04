import type React from "react"
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Server, Unlock, Laptop, Shield, ArrowUp, Headset } from "lucide-react"
import { IntersectionObserverWrapper } from "@/components/intersection-observer-wrapper"

interface FeatureProps {
  icon: React.ElementType
  title: string
  description: string
}

const features: FeatureProps[] = [
  {
    icon: Server,
    title: "Botnets Allowed",
    description:
      "We allow the use of botnets for testing and research purposes. You can operate them freely within legal boundaries.",
  },
  {
    icon: Unlock,
    title: "Freedom",
    description:
      "Enjoy complete freedom with our services. No restrictions, just full control over your virtual environment.",
  },
  {
    icon: Laptop,
    title: "Best VPS for Cheap Prices",
    description:
      "Our Virtual Private Servers (VPS) offer the best performance at the most affordable prices. High-quality servers without breaking the bank.",
  },
  {
    icon: Shield,
    title: "Cheap DDoS Protection",
    description:
      "Get cost-effective DDoS protection to keep your servers safe from attacks without spending a fortune.",
  },
  {
    icon: ArrowUp,
    title: "Scalable Resources",
    description:
      "Scale your server resources up or down easily based on your requirements. Flexible pricing and resource management.",
  },
  {
    icon: Headset,
    title: "24/7 Customer Support",
    description:
      "Our expert team is available around the clock to assist you with any issues or queries. Always here to help!",
  },
]

export default function FeaturesPage() {
  return (
    <section className="container mx-auto px-4 py-20 pt-24 sm:pt-32">
      {" "}
      {/* Removed glass-morphism */}
      <h2 className="text-5xl sm:text-6xl font-black mb-12 text-center tracking-tight">
        Our
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-500"> Features</span>
      </h2>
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
    </section>
  )
}
