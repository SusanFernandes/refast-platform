"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Bookmark } from "lucide-react"

export function SearchResults() {
  // Mock search results
  const results = [
    {
      id: "1",
      title: "Attention Is All You Need",
      authors: ["Ashish Vaswani", "Noam Shazeer", "Niki Parmar"],
      year: "2017",
      similarity: 95,
      abstract:
        "The dominant sequence transduction models are based on complex recurrent or convolutional neural networks...",
      domain: "Machine Learning",
      citations: 45000,
    },
    {
      id: "2",
      title: "BERT: Pre-training of Deep Bidirectional Transformers",
      authors: ["Jacob Devlin", "Ming-Wei Chang", "Kenton Lee"],
      year: "2018",
      similarity: 88,
      abstract: "We introduce a new language representation model called BERT...",
      domain: "Natural Language Processing",
      citations: 32000,
    },
    {
      id: "3",
      title: "GPT: Improving Language Understanding by Generative Pre-Training",
      authors: ["Alec Radford", "Karthik Narasimhan", "Tim Salimans"],
      year: "2018",
      similarity: 85,
      abstract: "Natural language understanding comprises a wide range of diverse tasks...",
      domain: "Machine Learning",
      citations: 28000,
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900">Search Results</h2>
        <p className="text-gray-600">{results.length} papers found</p>
      </div>

      <div className="space-y-4">
        {results.map((result) => (
          <div key={result.id} className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{result.title}</h3>
                  <Badge variant="outline" className="text-green-600 border-green-200">
                    {result.similarity}% match
                  </Badge>
                </div>
                <p className="text-gray-600 mb-2">
                  {result.authors.join(", ")} • {result.year} • {result.citations.toLocaleString()} citations
                </p>
                <Badge variant="secondary" className="mb-3">
                  {result.domain}
                </Badge>
              </div>
              <div className="flex items-center space-x-2 ml-4">
                <Button variant="outline" size="sm">
                  <Bookmark className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="sm">
                  <ExternalLink className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <p className="text-gray-700 leading-relaxed mb-4">{result.abstract}</p>

            <Button className="bg-black hover:bg-gray-800">View Paper Summary</Button>
          </div>
        ))}
      </div>

      <div className="text-center">
        <Button variant="outline" size="lg">
          Load More Results
        </Button>
      </div>
    </div>
  )
}
