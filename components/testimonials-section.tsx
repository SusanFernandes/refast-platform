import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Dr. Sarah Chen",
    role: "Research Scientist, Stanford AI Lab",
    content: "ReFast has transformed how I review literature. What used to take hours now takes minutes.",
    rating: 5,
  },
  {
    name: "Prof. Michael Rodriguez",
    role: "Computer Science, MIT",
    content: "The semantic search is incredible. It finds papers I never would have discovered otherwise.",
    rating: 5,
  },
  {
    name: "Dr. Emily Watson",
    role: "Biomedical Researcher, Harvard",
    content: "The chatbot feature is like having a research assistant that knows every paper in my field.",
    rating: 5,
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Loved by researchers worldwide</h2>
          <p className="text-xl text-gray-600">Join thousands of researchers who trust ReFast</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-sm">
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 mb-6 leading-relaxed">"{testimonial.content}"</p>
              <div>
                <div className="font-semibold text-gray-900">{testimonial.name}</div>
                <div className="text-sm text-gray-500">{testimonial.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
