"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Copy, Eye, EyeOff } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface SummarizationPanelProps {
  paperId: string
}

export function SummarizationPanel({ paperId }: SummarizationPanelProps) {
  const [showOriginal, setShowOriginal] = useState(false)
  const { toast } = useToast()

  const sections = [
    {
      id: "abstract",
      title: "Abstract",
      summary: "This paper introduces the Transformer architecture, which relies entirely on attention mechanisms...",
      original:
        "The dominant sequence transduction models are based on complex recurrent or convolutional neural networks...",
    },
    {
      id: "methodology",
      title: "Methodology",
      summary: "The authors propose a novel architecture based solely on attention mechanisms...",
      original:
        "We propose a new simple network architecture, the Transformer, based solely on attention mechanisms...",
    },
    {
      id: "results",
      title: "Results",
      summary: "The Transformer achieves state-of-the-art results on machine translation tasks...",
      original: "On both WMT 2014 English-to-German and WMT 2014 English-to-French translation tasks...",
    },
    {
      id: "conclusion",
      title: "Conclusion",
      summary: "The paper demonstrates that attention mechanisms alone can achieve excellent results...",
      original: "In this work, we presented the Transformer, the first sequence transduction model...",
    },
  ]

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast({
      title: "Copied to clipboard",
      description: "Summary has been copied to your clipboard.",
    })
  }

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900">AI Summary</h2>
        <Button variant="outline" size="sm" onClick={() => setShowOriginal(!showOriginal)}>
          {showOriginal ? <EyeOff className="w-4 h-4 mr-2" /> : <Eye className="w-4 h-4 mr-2" />}
          {showOriginal ? "Hide Original" : "Show Original"}
        </Button>
      </div>

      <Tabs defaultValue="abstract" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          {sections.map((section) => (
            <TabsTrigger key={section.id} value={section.id}>
              {section.title}
            </TabsTrigger>
          ))}
        </TabsList>

        {sections.map((section) => (
          <TabsContent key={section.id} value={section.id} className="mt-6">
            <div className="space-y-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-gray-900">Summary</h3>
                  <Button variant="ghost" size="sm" onClick={() => copyToClipboard(section.summary)}>
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>
                <p className="text-gray-700 leading-relaxed">{section.summary}</p>
              </div>

              {showOriginal && (
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-gray-900">Original Text</h3>
                    <Button variant="ghost" size="sm" onClick={() => copyToClipboard(section.original)}>
                      <Copy className="w-4 h-4" />
                    </Button>
                  </div>
                  <p className="text-gray-700 leading-relaxed">{section.original}</p>
                </div>
              )}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
