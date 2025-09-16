"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Search, Filter, MoreHorizontal, Eye, Share2, Trash2 } from "lucide-react"

export function PaperLibrary() {
  const [searchQuery, setSearchQuery] = useState("")

  // Mock papers data
  const papers = [
    {
      id: "1",
      title: "Attention Is All You Need",
      authors: ["Ashish Vaswani", "Noam Shazeer"],
      uploadDate: "2024-01-15",
      summary: "Introduces the Transformer architecture based entirely on attention mechanisms...",
      tags: ["Machine Learning", "NLP", "Transformers"],
    },
    {
      id: "2",
      title: "BERT: Pre-training of Deep Bidirectional Transformers",
      authors: ["Jacob Devlin", "Ming-Wei Chang"],
      uploadDate: "2024-01-10",
      summary: "Presents BERT, a new method for pre-training language representations...",
      tags: ["BERT", "Pre-training", "NLP"],
    },
    {
      id: "3",
      title: "GPT: Improving Language Understanding",
      authors: ["Alec Radford", "Karthik Narasimhan"],
      uploadDate: "2024-01-08",
      summary: "Demonstrates that large gains on diverse NLP tasks can be realized...",
      tags: ["GPT", "Language Models", "Transfer Learning"],
    },
  ]

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Your Papers</h2>
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <Input
              placeholder="Search papers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 w-64"
            />
          </div>
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        {papers.map((paper) => (
          <div key={paper.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="font-medium text-gray-900 mb-2">{paper.title}</h3>
                <p className="text-sm text-gray-600 mb-2">
                  {paper.authors.join(", ")} • Uploaded {paper.uploadDate}
                </p>
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">{paper.summary}</p>
                <div className="flex flex-wrap gap-2">
                  {paper.tags.map((tag, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm">
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>
                    <Eye className="w-4 h-4 mr-2" />
                    Open
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-red-600">
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
