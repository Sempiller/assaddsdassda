import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Users, ShieldCheck, Zap, Gem } from "lucide-react"
import { IntersectionObserverWrapper } from "@/components/intersection-observer-wrapper"

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center px-6 pt-24 sm:pt-32">
        {" "}
        {/* Removed glass-morphism */}
        <div className="max-w-7xl mx-auto text-center z-10">
          <div className="space-y-8 mb-16">
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black leading-tight tracking-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-500 animate-gradient-x">
                SempCloud
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed font-medium">
              Secure, Fast, and Scalable Hosting. The best performance at your fingertips.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-20">
            <Link href="/plans">
              <Button className="group relative primary-blue-gradient px-12 py-5 rounded-2xl font-bold text-lg text-white shadow-2xl hover:shadow-blue-500/40 transition-all duration-500 hover:scale-105 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/25 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-800"></div>
                <span className="relative flex items-center gap-3">Explore Plans</span>
              </Button>
            </Link>
            <Link href="/start">
              {" "}
              {/* Added Learn More button */}
              <Button className="group glass-morphism hover:bg-white/15 px-12 py-5 rounded-2xl font-bold text-lg transition-all duration-500 hover:scale-105 border border-white/20 hover:border-white/30 text-white">
                <span className="flex items-center gap-3">Learn More</span>
              </Button>
            </Link>
          </div>

          {/* Enhanced Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <IntersectionObserverWrapper className="feature-card rounded-2xl p-8 text-center group cursor-pointer">
              <div className="w-16 h-16 mx-auto mb-4 primary-blue-gradient rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Users className="w-8 h-8 text-white" />
              </div>
              <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-500 mb-2">
                10K+
              </div>
              <div className="text-gray-400 font-medium">Active Users</div>
            </IntersectionObserverWrapper>

            <IntersectionObserverWrapper className="feature-card rounded-2xl p-8 text-center group cursor-pointer">
              <div className="w-16 h-16 mx-auto mb-4 primary-blue-gradient rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <ShieldCheck className="w-8 h-8 text-white" />
              </div>
              <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-500 mb-2">
                99.9%
              </div>
              <div className="text-gray-400 font-medium">Uptime Guarantee</div>
            </IntersectionObserverWrapper>

            <IntersectionObserverWrapper className="feature-card rounded-2xl p-8 text-center group cursor-pointer">
              <div className="w-16 h-16 mx-auto mb-4 primary-blue-gradient rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-500 mb-2">
                Ultra
              </div>
              <div className="text-gray-400 font-medium">Fast Servers</div>
            </IntersectionObserverWrapper>

            <IntersectionObserverWrapper className="feature-card rounded-2xl p-8 text-center group cursor-pointer">
              <div className="w-16 h-16 mx-auto mb-4 primary-blue-gradient rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Gem className="w-8 h-8 text-white" />
              </div>
              <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-500 mb-2">
                Premium
              </div>
              <div className="text-gray-400 font-medium">Support</div>
            </IntersectionObserverWrapper>
          </div>
        </div>
      </section>

      {/* Why Choose SempCloud? Section */}
      <section id="why-choose" className="relative py-32 px-6">
        {" "}
        {/* Removed glass-morphism */}
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl sm:text-6xl font-black mb-8 tracking-tight">
              Why Choose
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-500">
                {" "}
                SempCloud?
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed font-medium">
              Experience the most advanced hosting platform with enterprise-grade security and performance.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            <IntersectionObserverWrapper className="feature-card rounded-3xl p-10 group cursor-pointer relative overflow-hidden">
              <div className="absolute top-4 right-4 w-3 h-3 bg-blue-400 rounded-full animate-pulse shadow-lg shadow-blue-400/50"></div>
              <div className="icon-container w-24 h-24 primary-blue-gradient rounded-3xl flex items-center justify-center mb-8 group-hover:scale-110 transition-all duration-500 shadow-2xl">
                <ShieldCheck className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-3xl font-bold mb-6 text-white group-hover:text-blue-400 transition-colors duration-300">
                Advanced Security
              </h3>
              <p className="text-gray-400 leading-relaxed mb-8 text-lg group-hover:text-gray-300 transition-colors duration-300">
                Military-grade encryption with multi-layered protection systems ensuring complete data safety.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                  <span className="text-gray-300 font-medium">Robust DDoS Protection</span>
                </div>
                <div className="flex items-center gap-4">
                  <div
                    className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"
                    style={{ animationDelay: "0.2s" }}
                  ></div>
                  <span className="text-gray-300 font-medium">No Logs Policy</span>
                </div>
                <div className="flex items-center gap-4">
                  <div
                    className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"
                    style={{ animationDelay: "0.4s" }}
                  ></div>
                  <span className="text-gray-300 font-medium">Encrypted Connections</span>
                </div>
              </div>
            </IntersectionObserverWrapper>

            <IntersectionObserverWrapper className="feature-card rounded-3xl p-10 group cursor-pointer relative overflow-hidden">
              <div className="absolute top-4 right-4 w-3 h-3 bg-blue-400 rounded-full animate-pulse shadow-lg shadow-blue-400/50"></div>
              <div className="icon-container w-24 h-24 primary-blue-gradient rounded-3xl flex items-center justify-center mb-8 group-hover:scale-110 transition-all duration-500 shadow-2xl">
                <Zap className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-3xl font-bold mb-6 text-white group-hover:text-blue-400 transition-colors duration-300">
                Lightning Fast
              </h3>
              <p className="text-gray-400 leading-relaxed mb-8 text-lg group-hover:text-gray-300 transition-colors duration-300">
                Experience unparalleled speed with our optimized global network.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                  <span className="text-gray-300 font-medium">High Bandwidth</span>
                </div>
                <div className="flex items-center gap-4">
                  <div
                    className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"
                    style={{ animationDelay: "0.2s" }}
                  ></div>
                  <span className="text-gray-300 font-medium">SSD Storage</span>
                </div>
                <div className="flex items-center gap-4">
                  <div
                    className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"
                    style={{ animationDelay: "0.4s" }}
                  ></div>
                  <span className="text-gray-300 font-medium">Low Latency</span>
                </div>
              </div>
            </IntersectionObserverWrapper>

            <IntersectionObserverWrapper className="feature-card rounded-3xl p-10 group cursor-pointer relative overflow-hidden">
              <div className="absolute top-4 right-4 w-3 h-3 bg-blue-400 rounded-full animate-pulse shadow-lg shadow-blue-400/50"></div>
              <div className="icon-container w-24 h-24 primary-blue-gradient rounded-3xl flex items-center justify-center mb-8 group-hover:scale-110 transition-all duration-500 shadow-2xl">
                <Gem className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-3xl font-bold mb-6 text-white group-hover:text-blue-400 transition-colors duration-300">
                Scalable Resources
              </h3>
              <p className="text-gray-400 leading-relaxed mb-8 text-lg group-hover:text-gray-300 transition-colors duration-300">
                Easily scale your server resources up or down based on your requirements.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                  <span className="text-gray-300 font-medium">Flexible CPU/Memory</span>
                </div>
                <div className="flex items-center gap-4">
                  <div
                    className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"
                    style={{ animationDelay: "0.2s" }}
                  ></div>
                  <span className="text-gray-300 font-medium">Expandable Storage</span>
                </div>
                <div className="flex items-center gap-4">
                  <div
                    className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"
                    style={{ animationDelay: "0.4s" }}
                  ></div>
                  <span className="text-gray-300 font-medium">On-demand Bandwidth</span>
                </div>
              </div>
            </IntersectionObserverWrapper>
          </div>

          {/* Additional Features */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <IntersectionObserverWrapper className="feature-card rounded-2xl p-8 group cursor-pointer">
              <div className="icon-container w-20 h-20 primary-blue-gradient rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-all duration-500 shadow-xl">
                <Users className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-white group-hover:text-blue-400 transition-colors duration-300">
                Anonymity
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                Your privacy is our top priority. We ensure full anonymity with encrypted connections.
              </p>
            </IntersectionObserverWrapper>

            <IntersectionObserverWrapper className="feature-card rounded-2xl p-8 group cursor-pointer">
              <div className="icon-container w-20 h-20 primary-blue-gradient rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-all duration-500 shadow-xl">
                <ShieldCheck className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-white group-hover:text-blue-400 transition-colors duration-300">
                No Logs
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                We do not store any logs. Your activity remains confidential and untraceable.
              </p>
            </IntersectionObserverWrapper>

            <IntersectionObserverWrapper className="feature-card rounded-2xl p-8 group cursor-pointer">
              <div className="icon-container w-20 h-20 primary-blue-gradient rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-all duration-500 shadow-xl">
                <Zap className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-white group-hover:text-blue-400 transition-colors duration-300">
                Freedom
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                Unrestricted access to content from anywhere in the world. Bypass geo-blocks.
              </p>
            </IntersectionObserverWrapper>

            <IntersectionObserverWrapper className="feature-card rounded-2xl p-8 group cursor-pointer">
              <div className="icon-container w-20 h-20 primary-blue-gradient rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-all duration-500 shadow-xl">
                <Gem className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-white group-hover:text-blue-400 transition-colors duration-300">
                Best VPS for Cheap Prices
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                Our Virtual Private Servers (VPS) offer the best performance at the most affordable prices.
              </p>
            </IntersectionObserverWrapper>
          </div>
        </div>
      </section>

      {/* Compare Plans Table */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-white">Compare Our Plans</h2>
          <div className="overflow-x-auto glass-morphism rounded-xl p-4 border border-white/10">
            <table className="w-full border-collapse text-center text-gray-300">
              <thead>
                <tr className="bg-gradient-to-r from-blue-600/30 to-blue-700/30 text-white rounded-t-lg">
                  <th className="p-4 border-b border-r border-white/10 first:rounded-tl-lg">Feature</th>
                  <th className="p-4 border-b border-r border-white/10">Starter</th>
                  <th className="p-4 border-b border-r border-white/10">Basic</th>
                  <th className="p-4 border-b border-r border-white/10">Pro</th>
                  <th className="p-4 border-b border-r border-white/10">Premium</th>
                  <th className="p-4 border-b border-r border-white/10">Ultra</th>
                  <th className="p-4 border-b border-white/10 last:rounded-tr-lg">Company</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-white/5 hover:bg-white/10 transition-colors duration-200">
                  <td className="p-4 border-b border-r border-white/10">CPU</td>
                  <td className="p-4 border-b border-r border-white/10">4 Core</td>
                  <td className="p-4 border-b border-r border-white/10">32 Core</td>
                  <td className="p-4 border-b border-r border-white/10">64 Core</td>
                  <td className="p-4 border-b border-r border-white/10">128 Core</td>
                  <td className="p-4 border-b border-r border-white/10">256 Core</td>
                  <td className="p-4 border-b border-white/10">512 Core</td>
                </tr>
                <tr className="bg-white/2 hover:bg-white/10 transition-colors duration-200">
                  <td className="p-4 border-b border-r border-white/10">Memory</td>
                  <td className="p-4 border-b border-r border-white/10">8GB</td>
                  <td className="p-4 border-b border-r border-white/10">16GB</td>
                  <td className="p-4 border-b border-r border-white/10">64GB</td>
                  <td className="p-4 border-b border-r border-white/10">128GB</td>
                  <td className="p-4 border-b border-r border-white/10">256GB</td>
                  <td className="p-4 border-b border-white/10">512GB</td>
                </tr>
                <tr className="bg-white/5 hover:bg-white/10 transition-colors duration-200">
                  <td className="p-4 border-b border-r border-white/10">SSD</td>
                  <td className="p-4 border-b border-r border-white/10">128GB</td>
                  <td className="p-4 border-b border-r border-white/10">256GB</td>
                  <td className="p-4 border-b border-r border-white/10">1,024GB</td>
                  <td className="p-4 border-b border-r border-white/10">2,048GB</td>
                  <td className="p-4 border-b border-r border-white/10">4,096GB</td>
                  <td className="p-4 border-b border-white/10">10,240GB</td>
                </tr>
                <tr className="bg-white/2 hover:bg-white/10 transition-colors duration-200">
                  <td className="p-4 border-b border-r border-white/10">Bandwidth</td>
                  <td className="p-4 border-b border-r border-white/10">500Mbps</td>
                  <td className="p-4 border-b border-r border-white/10">1Gbps</td>
                  <td className="p-4 border-b border-r border-white/10">10Gbps</td>
                  <td className="p-4 border-b border-r border-white/10">50Gbps</td>
                  <td className="p-4 border-b border-r border-white/10">100Gbps</td>
                  <td className="p-4 border-b border-white/10">1000Gbps</td>
                </tr>
                <tr className="bg-white/5 hover:bg-white/10 transition-colors duration-200">
                  <td className="p-4 border-r border-white/10 last:rounded-bl-lg">Price</td>
                  <td className="p-4 border-r border-white/10">$10/month</td>
                  <td className="p-4 border-r border-white/10">$20/month</td>
                  <td className="p-4 border-r border-white/10">$50/month</td>
                  <td className="p-4 border-r border-white/10">$120/month</td>
                  <td className="p-4 border-r border-white/10">$240/month</td>
                  <td className="p-4 last:rounded-br-lg">$540/month</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 px-6">
        {" "}
        {/* Removed glass-morphism */}
        <div className="max-w-5xl mx-auto text-center">
          <IntersectionObserverWrapper className="feature-card rounded-3xl p-16 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-blue-500/10 to-blue-500/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-2000"></div>
            <div className="relative z-10">
              <h2 className="text-5xl sm:text-6xl font-black mb-8 tracking-tight">
                Ready to
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-500">
                  {" "}
                  Experience
                </span>
                <br />
                SempCloud?
              </h2>
              <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed font-medium">
                Join thousands of users who trust SempCloud for their hosting needs. Experience the future today.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Link href="/plans">
                  <Button className="group primary-blue-gradient px-12 py-5 rounded-2xl font-bold text-lg text-white shadow-2xl hover:shadow-blue-500/40 transition-all duration-500 hover:scale-105 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/25 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-800"></div>
                    <span className="relative flex items-center gap-3">Get Started Now</span>
                  </Button>
                </Link>
              </div>
            </div>
          </IntersectionObserverWrapper>
        </div>
      </section>
    </>
  )
}
