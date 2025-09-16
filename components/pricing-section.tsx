import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    features: ["5 papers per month", "Basic summarization", "Standard chatbot", "Community support"],
  },
  {
    name: "Pro",
    price: "$19",
    period: "per month",
    features: [
      "Unlimited papers",
      "Advanced summarization",
      "Priority chatbot",
      "Timeline visualization",
      "Semantic search",
      "Export features",
      "Priority support",
    ],
    popular: true,
  },
  {
    name: "Team",
    price: "$49",
    period: "per month",
    features: [
      "Everything in Pro",
      "Team collaboration",
      "Shared libraries",
      "Admin dashboard",
      "API access",
      "Custom integrations",
      "Dedicated support",
    ],
  },
]

export function PricingSection() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Simple, transparent pricing</h2>
          <p className="text-xl text-gray-600">Start free, upgrade when you need more</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl p-8 ${
                plan.popular ? "ring-2 ring-black shadow-lg scale-105" : "border border-gray-200 shadow-sm"
              }`}
            >
              {plan.popular && (
                <div className="bg-black text-white text-sm font-medium px-3 py-1 rounded-full inline-block mb-4">
                  Most Popular
                </div>
              )}
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <div className="flex items-baseline">
                  <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                  <span className="text-gray-500 ml-2">/{plan.period}</span>
                </div>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center">
                    <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                className={`w-full ${plan.popular ? "bg-black hover:bg-gray-800" : "bg-gray-900 hover:bg-black"}`}
              >
                {plan.name === "Free" ? "Get Started" : "Start Free Trial"}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
