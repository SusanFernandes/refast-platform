import { Button } from "@/components/ui/button"
import { ArrowRight, Upload, Sparkles } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-mountains.png"
          alt="Mountain landscape"
          fill
          className="object-cover opacity-20"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/60 to-white/80" />
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6">
            <div className="inline-flex items-center px-4 py-2 bg-gray-100 rounded-full text-sm text-gray-600 mb-6">
              <Sparkles className="w-4 h-4 mr-2" />
              100K+ active users
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            Research. Summarized.
            <br />
            <span className="text-gray-600">Wherever your mind goes.</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Summarize any research paper in seconds with AI. Smart summarization, paper-specific chatbot, and semantic
            search - ready whenever inspiration hits.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Link href="/upload">
              <Button size="lg" className="bg-black hover:bg-gray-800 text-white px-8 py-4 text-lg">
                <Upload className="w-5 h-5 mr-2" />
                Upload a Paper
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="px-8 py-4 text-lg bg-transparent">
              Try Demo
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>

          <div className="text-sm text-gray-500">
            Loved by researchers at Stanford, MIT, and 500+ universities worldwide
          </div>
        </div>
      </div>
    </section>
  )
}
