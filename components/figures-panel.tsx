"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { ZoomIn, Download } from "lucide-react"

interface FiguresPanelProps {
  paperId: string
}

export function FiguresPanel({ paperId }: FiguresPanelProps) {
  const [selectedFigure, setSelectedFigure] = useState<any>(null)

  // Mock figures data
  const figures = [
    {
      id: "1",
      title: "Figure 1: The Transformer Architecture",
      caption:
        "The Transformer follows this overall architecture using stacked self-attention and point-wise, fully connected layers...",
      imageUrl: "/placeholder.svg?height=300&width=400",
      explanation: "This figure shows the complete Transformer architecture with encoder and decoder stacks...",
    },
    {
      id: "2",
      title: "Table 1: Results on WMT Translation Tasks",
      caption: "Results on the WMT 2014 English-to-German and English-to-French translation tasks...",
      imageUrl: "/placeholder.svg?height=200&width=400",
      explanation: "This table demonstrates the superior performance of the Transformer model...",
    },
    {
      id: "3",
      title: "Figure 2: Attention Visualization",
      caption: "Visualization of attention weights in different layers of the Transformer...",
      imageUrl: "/placeholder.svg?height=250&width=400",
      explanation: "This visualization shows how the attention mechanism focuses on different parts...",
    },
  ]

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Figures & Tables</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {figures.map((figure) => (
          <div key={figure.id} className="border border-gray-200 rounded-lg overflow-hidden">
            <div className="relative group">
              <img
                src={figure.imageUrl || "/placeholder.svg"}
                alt={figure.title}
                className="w-full h-48 object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-200 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex space-x-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button size="sm" variant="secondary">
                        <ZoomIn className="w-4 h-4 mr-1" />
                        View
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl">
                      <DialogHeader>
                        <DialogTitle>{figure.title}</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        <img
                          src={figure.imageUrl || "/placeholder.svg"}
                          alt={figure.title}
                          className="w-full h-auto rounded-lg"
                        />
                        <div className="bg-blue-50 p-4 rounded-lg">
                          <h4 className="font-medium text-gray-900 mb-2">AI Explanation</h4>
                          <p className="text-gray-700">{figure.explanation}</p>
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900 mb-2">Caption</h4>
                          <p className="text-gray-600 text-sm">{figure.caption}</p>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                  <Button size="sm" variant="secondary">
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-medium text-gray-900 mb-2">{figure.title}</h3>
              <p className="text-sm text-gray-600 line-clamp-2">{figure.caption}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
