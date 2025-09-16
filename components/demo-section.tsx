import { Button } from "@/components/ui/button"
import { Play } from "lucide-react"

export function DemoSection() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">See ReFast in Action</h2>
          <p className="text-xl text-gray-600 mb-12">Watch how researchers are using ReFast to accelerate their work</p>

          <div className="relative bg-gray-100 rounded-2xl aspect-video flex items-center justify-center">
            <Button size="lg" className="bg-black hover:bg-gray-800">
              <Play className="w-6 h-6 mr-2" />
              Watch Demo
            </Button>
          </div>

          <div className="mt-8 text-sm text-gray-500">2 minute overview • No signup required</div>
        </div>
      </div>
    </section>
  )
}
