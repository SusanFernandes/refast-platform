"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Plus } from "lucide-react"

interface SimilarPapersProps {
  paperId: string
}

export function SimilarPapers({ paperId }: SimilarPapersProps) {
  // Mock similar papers data
  const similarPapers = [
    {
      id: "1",
      title: "BERT: Pre-training of Deep Bidirectional Transformers",
      authors: ["Jacob Devlin", "Ming-Wei Chang"],
      year: "2018",
      similarity: 92,
      abstract: "We introduce a new language representation model called BERT...",
    },
    {
      id: "2",
      title: "GPT: Improving Language Understanding by Generative Pre-Training",
      authors: ["Alec Radford", "Karthik Narasimhan"],
      year: "2018",
      similarity: 88,
      abstract: "Natural language understanding comprises a wide range of diverse tasks...",
    },
    {
      id: "3",
      title: "T5: Exploring the Limits of Transfer Learning",
      authors: ["Colin Raffel", "Noam Shazeer"],
      year: "2019",
      similarity: 85,
      abstract: "Transfer learning has become a dominant approach in NLP...",
    },
  ]

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Similar Papers</h2>

      <div className="space-y-4">
        {similarPapers.map((paper) => (
          <div key={paper.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <h3 className="font-medium text-gray-900 mb-1 line-clamp-2">{paper.title}</h3>
                <p className="text-sm text-gray-600 mb-2">
                  {paper.authors.join(", ")} • {paper.year}
                </p>
              </div>
              <Badge variant="secondary" className="ml-2 flex-shrink-0">
                {paper.similarity}% match
              </Badge>
            </div>

            <p className="text-sm text-gray-600 mb-3 line-clamp-2">{paper.abstract}</p>

            <div className="flex items-center space-x-2">
              <Button size="sm" variant="outline">
                <ExternalLink className="w-3 h-3 mr-1" />
                View Paper
              </Button>
              <Button size="sm" variant="outline">
                <Plus className="w-3 h-3 mr-1" />
                Add to Timeline
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Button variant="outline" className="w-full mt-4 bg-transparent">
        View More Similar Papers
      </Button>
    </div>
  )
}
