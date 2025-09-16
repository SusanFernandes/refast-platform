"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Calendar, Users } from "lucide-react"

interface TimelineChartProps {
  topic: string
}

export function TimelineChart({ topic }: TimelineChartProps) {
  const [selectedYear, setSelectedYear] = useState<number | null>(null)

  // Mock timeline data
  const timelineData = [
    {
      year: 2017,
      summary: "Introduction of Transformer architecture revolutionizes sequence modeling",
      keyPapers: [{ title: "Attention Is All You Need", citations: 45000, impact: "high" }],
      citationImpact: 45000,
      trends: ["Self-attention mechanisms", "Encoder-decoder architecture"],
    },
    {
      year: 2018,
      summary: "BERT and GPT demonstrate the power of pre-trained language models",
      keyPapers: [
        { title: "BERT: Pre-training of Deep Bidirectional Transformers", citations: 32000, impact: "high" },
        { title: "GPT: Improving Language Understanding", citations: 28000, impact: "high" },
      ],
      citationImpact: 60000,
      trends: ["Pre-training", "Transfer learning", "Bidirectional encoding"],
    },
    {
      year: 2019,
      summary: "Scaling up transformer models with T5 and exploring text-to-text frameworks",
      keyPapers: [
        { title: "T5: Exploring the Limits of Transfer Learning", citations: 15000, impact: "medium" },
        { title: "RoBERTa: A Robustly Optimized BERT Pretraining Approach", citations: 12000, impact: "medium" },
      ],
      citationImpact: 27000,
      trends: ["Text-to-text transfer", "Model scaling", "Training optimization"],
    },
    {
      year: 2020,
      summary: "GPT-3 demonstrates emergent capabilities at scale",
      keyPapers: [{ title: "GPT-3: Language Models are Few-Shot Learners", citations: 25000, impact: "high" }],
      citationImpact: 25000,
      trends: ["Few-shot learning", "Emergent abilities", "Large-scale models"],
    },
  ]

  const maxImpact = Math.max(...timelineData.map((d) => d.citationImpact))

  return (
    <div className="space-y-6">
      {/* Timeline Visualization */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TrendingUp className="w-5 h-5" />
            <span>Research Timeline: {topic}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-300"></div>

            <div className="space-y-8">
              {timelineData.map((item, index) => (
                <div key={item.year} className="relative flex items-start space-x-4">
                  {/* Year node */}
                  <div
                    className={`relative z-10 w-16 h-16 rounded-full border-4 border-white shadow-lg flex items-center justify-center cursor-pointer transition-all ${
                      selectedYear === item.year ? "bg-black text-white scale-110" : "bg-gray-100 hover:bg-gray-200"
                    }`}
                    onClick={() => setSelectedYear(selectedYear === item.year ? null : item.year)}
                    style={{
                      backgroundColor:
                        selectedYear === item.year
                          ? "#000"
                          : `rgba(0, 0, 0, ${0.1 + (item.citationImpact / maxImpact) * 0.4})`,
                    }}
                  >
                    <span className="font-bold text-sm">{item.year}</span>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-gray-900">{item.year}</h3>
                        <div className="flex items-center space-x-2">
                          <Badge variant="outline" className="flex items-center space-x-1">
                            <Users className="w-3 h-3" />
                            <span>{item.citationImpact.toLocaleString()} citations</span>
                          </Badge>
                        </div>
                      </div>
                      <p className="text-gray-600 mb-3">{item.summary}</p>

                      {/* Key trends */}
                      <div className="flex flex-wrap gap-2 mb-3">
                        {item.trends.map((trend, trendIndex) => (
                          <Badge key={trendIndex} variant="secondary" className="text-xs">
                            {trend}
                          </Badge>
                        ))}
                      </div>

                      {/* Expandable key papers */}
                      {selectedYear === item.year && (
                        <div className="mt-4 pt-4 border-t border-gray-200">
                          <h4 className="font-medium text-gray-900 mb-3">Key Papers</h4>
                          <div className="space-y-2">
                            {item.keyPapers.map((paper, paperIndex) => (
                              <div
                                key={paperIndex}
                                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                              >
                                <div className="flex-1">
                                  <h5 className="font-medium text-gray-900 text-sm">{paper.title}</h5>
                                  <p className="text-xs text-gray-600">{paper.citations.toLocaleString()} citations</p>
                                </div>
                                <Badge variant={paper.impact === "high" ? "default" : "secondary"} className="ml-2">
                                  {paper.impact} impact
                                </Badge>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-blue-500" />
              <div>
                <p className="text-sm text-gray-600">Time Span</p>
                <p className="text-2xl font-bold text-gray-900">
                  {Math.max(...timelineData.map((d) => d.year)) - Math.min(...timelineData.map((d) => d.year)) + 1}{" "}
                  years
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-green-500" />
              <div>
                <p className="text-sm text-gray-600">Total Citations</p>
                <p className="text-2xl font-bold text-gray-900">
                  {timelineData.reduce((sum, item) => sum + item.citationImpact, 0).toLocaleString()}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Users className="w-5 h-5 text-purple-500" />
              <div>
                <p className="text-sm text-gray-600">Key Papers</p>
                <p className="text-2xl font-bold text-gray-900">
                  {timelineData.reduce((sum, item) => sum + item.keyPapers.length, 0)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
