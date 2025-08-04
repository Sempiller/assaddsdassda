"use client"

import { Button } from "@/components/ui/button"
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Check } from "lucide-react"
import { IntersectionObserverWrapper } from "@/components/intersection-observer-wrapper"

interface PlanProps {
  name: string
  cpu: string
  memory: string
  ssd: string
  bandwidth: string
  price: string
}

const plans: PlanProps[] = [
  { name: "Starter Plan", cpu: "4 Core", memory: "8GB", ssd: "128GB", bandwidth: "500Mbps", price: "$10/month" },
  { name: "Basic Plan", cpu: "32 Core", memory: "16GB", ssd: "256GB", bandwidth: "1Gbps", price: "$20/month" },
  { name: "Pro Plan", cpu: "64 Core", memory: "64GB", ssd: "1024GB", bandwidth: "10Gbps", price: "$50/month" },
  { name: "Premium Plan", cpu: "128 Core", memory: "128GB", ssd: "2048GB", bandwidth: "50Gbps", price: "$120/month" },
  { name: "Ultra Plan", cpu: "256 Core", memory: "256GB", ssd: "4,096GB", bandwidth: "100Gbps", price: "$240/month" },
  {
    name: "Company Plan",
    cpu: "512 Core",
    memory: "512GB",
    ssd: "10,240GB",
    bandwidth: "1000Gbps",
    price: "$540/month",
  },
]

export default function PlansPage() {
  return (
    <section className="container mx-auto px-4 py-20 pt-24 sm:pt-32">
      {" "}
      {/* Removed glass-morphism */}
      <h2 className="text-5xl sm:text-6xl font-black mb-12 text-center tracking-tight">
        Choose Your
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-500"> Plan</span>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {plans.map((plan, index) => (
          <IntersectionObserverWrapper
            key={index}
            className="feature-card p-6 rounded-lg text-center flex flex-col justify-between"
          >
            <CardHeader>
              <CardTitle className="text-2xl font-bold mb-4 text-white">{plan.name}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <ul className="mb-6 text-gray-300 space-y-2">
                <li className="flex items-center justify-center gap-2">
                  <Check className="w-4 h-4 text-blue-400" /> CPU: {plan.cpu}
                </li>
                <li className="flex items-center justify-center gap-2">
                  <Check className="w-4 h-4 text-blue-400" /> Memory: {plan.memory}
                </li>
                <li className="flex items-center justify-center gap-2">
                  <Check className="w-4 h-4 text-blue-400" /> SSD: {plan.ssd}
                </li>
                <li className="flex items-center justify-center gap-2">
                  <Check className="w-4 h-4 text-blue-400" /> Bandwidth: {plan.bandwidth}
                </li>
              </ul>
              <div className="text-3xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-500">
                {plan.price}
              </div>
            </CardContent>
            <Dialog>
              <DialogTrigger asChild>
                <Button className="primary-blue-gradient text-white px-6 py-2 rounded-lg hover:opacity-90 transition w-full">
                  Get Started
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-gray-900 text-white border-gray-700">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-500">
                    Contact Us
                  </DialogTitle>
                  <DialogDescription className="text-gray-300">
                    To purchase the {plan.name}, please contact our sales team.
                  </DialogDescription>
                </DialogHeader>
                <div className="mt-4 text-center">
                  <p className="text-gray-200">You can reach us via:</p>
                  <p className="text-blue-400 mt-2">
                    Email:{" "}
                    <a href="mailto:sales@semp.cloud" className="hover:underline">
                      sales@semp.cloud
                    </a>
                  </p>
                  <p className="text-blue-400">
                    Telegram:{" "}
                    <a
                      href="https://t.me/sempillerian"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      Contact our Telegram
                    </a>
                  </p>
                </div>
              </DialogContent>
            </Dialog>
          </IntersectionObserverWrapper>
        ))}
      </div>
    </section>
  )
}
