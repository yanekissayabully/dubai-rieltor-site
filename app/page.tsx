import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Phone, Star, Building, Home, Key, Users } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import  Header from "@/components/Header"
import Footer from "@/components/Footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      

      {/* Main Content */}

      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-gray-50 via-white to-amber-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-100/20 to-transparent transform -skew-y-1"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-100">Real estate in Dubai</Badge>
                <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  Your dream property in <span className="text-amber-600">Dubai</span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Exclusive real estate in the most prestigious areas of Dubai. A personal approach and
                  professional support at every stage.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                {/* <Button
                  size="lg"
                  className="bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white px-8 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  Посмотреть объекты
                </Button> */}
<Button
  asChild
  size="lg"
  variant="outline"
  className="border-2 border-amber-600 text-amber-600 hover:bg-amber-600 hover:text-white bg-transparent transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
>
  <Link
    href="https://wa.me/971559873460"
    target="_blank"
    rel="noopener noreferrer"
  >
    Free consultation
  </Link>
</Button>

              </div>
              <div className="flex items-center space-x-8 pt-4">
                <div className="text-center transform hover:scale-110 transition-all duration-300">
                  <div className="text-2xl font-bold text-gray-900 bg-gradient-to-r from-amber-600 to-amber-700 bg-clip-text text-transparent">
                    500M AED+
                  </div>
                  <div className="text-sm text-gray-600">transaction volume</div>
                </div>
                <div className="text-center transform hover:scale-110 transition-all duration-300">
                  <div className="text-2xl font-bold text-gray-900 bg-gradient-to-r from-amber-600 to-amber-700 bg-clip-text text-transparent">
                    98%
                  </div>
                  <div className="text-sm text-gray-600">client satisfaction</div>
                </div>
                <div className="text-center transform hover:scale-110 transition-all duration-300">
                  <div className="text-2xl font-bold text-gray-900 bg-gradient-to-r from-amber-600 to-amber-700 bg-clip-text text-transparent">
                    5+
                  </div>
                  <div className="text-sm text-gray-600">years of experience</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <Image
                src="/2.jpg"
                alt="Роскошная недвижимость в Дубае"
                width={500}
                height={600}
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                    <Star className="h-6 w-6 text-amber-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">4.9/5</div>
                    <div className="text-sm text-gray-600">client rating</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A full range of real estate services in Dubai from a professional realtor
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 bg-gradient-to-br from-white to-gray-50">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Home className="h-8 w-8 text-amber-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Buying Property</h3>
                <p className="text-gray-600">We will help you find and buy the perfect property in Dubai</p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 bg-gradient-to-br from-white to-gray-50">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Key className="h-8 w-8 text-amber-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Renting</h3>
                <p className="text-gray-600">We will find the best rental options to suit your needs</p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 bg-gradient-to-br from-white to-gray-50">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Building className="h-8 w-8 text-amber-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Investments</h3>
                <p className="text-gray-600">Consulting on investment real estate</p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 bg-gradient-to-br from-white to-gray-50">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="h-8 w-8 text-amber-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Legal Support</h3>
                <p className="text-gray-600">Comprehensive legal support for transactions</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gradient-to-br from-white via-gray-50 to-amber-50 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Image
                src="/3.jpg"
                alt="Профессиональный риелтор"
                width={600}
                height={500}
                className="rounded-2xl shadow-2xl transform hover:scale-105 transition-all duration-500 hover:shadow-3xl"
              />
            </div>
            <div className="space-y-6">
              <div>
                <h2 className="text-4xl font-bold text-gray-900 mb-4">About Us</h2>
                <p className="text-xl text-gray-600 leading-relaxed mb-6">
                  Dynamic real estate advisors with a strong track record in Dubai’s luxury property sector. With several years of hands-on experience, we specialize in helping clients invest smartly and profitably across prime developments in the UAE. Our portfolio includes high-profile off-plan and ready properties, with over AED 500M+ in closed deals. Known for our sharp market instincts and client-focused approach, we’ve built a trusted reputation among international investors, entrepreneurs, and high-net-worth individuals.
                </p>
              </div>
              <div className="space-y-4">
                <div className="flex items-start space-x-3 transform hover:translate-x-2 transition-all duration-300">
                  <div className="w-6 h-6 bg-gradient-to-r from-amber-100 to-amber-200 rounded-full flex items-center justify-center mt-1 shadow-lg">
                    <div className="w-2 h-2 bg-gradient-to-r from-amber-600 to-amber-700 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Personalized approach</h4>
                    <p className="text-gray-600">Individual work with each client</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 transform hover:translate-x-2 transition-all duration-300">
                  <div className="w-6 h-6 bg-gradient-to-r from-amber-100 to-amber-200 rounded-full flex items-center justify-center mt-1 shadow-lg">
                    <div className="w-2 h-2 bg-gradient-to-r from-amber-600 to-amber-700 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Market Expertise</h4>
                    <p className="text-gray-600">In-depth knowledge of the Dubai real estate market</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 transform hover:translate-x-2 transition-all duration-300">
                  <div className="w-6 h-6 bg-gradient-to-r from-amber-100 to-amber-200 rounded-full flex items-center justify-center mt-1 shadow-lg">
                    <div className="w-2 h-2 bg-gradient-to-r from-amber-600 to-amber-700 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Comprehensive Support</h4>
                    <p className="text-gray-600">From search to document processing</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      
    </div>
  )
}
