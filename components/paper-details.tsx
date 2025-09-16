"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Bookmark, Share2, Download, ExternalLink } from "lucide-react"

interface PaperDetailsProps {
  paperId: string
}

export function PaperDetails({ paperId }: PaperDetailsProps) {
  const [isBookmarked, setIsBookmarked] = useState(false)

  // Mock paper data
  const paper = {
    title: "Attention Is All You Need",
    authors: ["Ashish Vaswani", "Noam Shazeer", "Niki Parmar", "Jakob Uszkoreit"],
    journal: "Neural Information Processing Systems",
    year: "2017",
    abstract:
      "The dominant sequence transduction models are based on complex recurrent or convolutional neural networks...",
    tags: ["Machine Learning", "Natural Language Processing", "Transformers", "Attention Mechanism"],
  }

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">{paper.title}</h1>
          <p className="text-gray-600 mb-2">
            {paper.authors.join(", ")} • {paper.journal} ({paper.year})
          </p>
        </div>
        <div className="flex items-center space-x-2 ml-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsBookmarked(!isBookmarked)}
            className={isBookmarked ? "bg-yellow-50 border-yellow-200" : ""}
          >
            <Bookmark className={`w-4 h-4 ${isBookmarked ? "fill-yellow-400 text-yellow-400" : ""}`} />
          </Button>
          <Button variant="outline" size="sm">
            <Share2 className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="sm">
            <ExternalLink className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex flex-wrap gap-2">
          {paper.tags.map((tag, index) => (
            <Badge key={index} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-gray-900 mb-2">Abstract</h3>
        <p className="text-gray-600 leading-relaxed">{paper.abstract}</p>
      </div>
    </div>
  )
}
