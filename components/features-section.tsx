import { Brain, MessageSquare, TimerIcon as Timeline, Search, FileText, Zap } from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "Smart Summarization",
    description: "AI-powered section-wise summaries that capture key insights from methodology to conclusions.",
  },
  {
    icon: MessageSquare,
    title: "Paper-Specific Chatbot",
    description: "Ask questions about any paper and get instant, contextual answers with inline citations.",
  },
  {
    icon: Timeline,
    title: "Timeline Visualization",
    description: "Track research evolution over time with interactive timelines and trend analysis.",
  },
  {
    icon: Search,
    title: "Semantic Paper Search",
    description: "Find papers by meaning, not just keywords. Discover relevant research effortlessly.",
  },
  {
    icon: FileText,
    title: "Figure Analysis",
    description: "AI explanations for graphs, tables, and figures with extracted captions.",
  },
  {
    icon: Zap,
    title: "Instant Processing",
    description: "Upload and get summaries in seconds. No waiting, just instant insights.",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Everything you need for research</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Powerful AI tools designed to accelerate your research workflow
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center mb-6">
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
