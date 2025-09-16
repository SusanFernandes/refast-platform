"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Calendar, ArrowRight } from "lucide-react"
import Link from "next/link"

export function TimelineTopics() {
  // Mock timeline topics data
  const topics = [
    {
      id: "1",
      name: "Transformer Models",
      paperCount: 15,
      lastUpdated: "2024-01-15",
      trend: "up",
    },
    {
      id: "2",
      name: "Computer Vision",
      paperCount: 8,
      lastUpdated: "2024-01-12",
      trend: "stable",
    },
    {
      id: "3",
      name: "Reinforcement Learning",
      paperCount: 12,
      lastUpdated: "2024-01-10",
      trend: "up",
    },
  ]

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Timeline Topics</h2>

      <div className="space-y-4">
        {topics.map((topic) => (
          <div key={topic.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-medium text-gray-900">{topic.name}</h3>
              <div className="flex items-center space-x-1">
                <TrendingUp className={`w-4 h-4 ${topic.trend === "up" ? "text-green-500" : "text-gray-400"}`} />
                <Badge variant="secondary">{topic.paperCount} papers</Badge>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-3 flex items-center">
              <Calendar className="w-4 h-4 mr-1" />
              Last updated {topic.lastUpdated}
            </p>
            <Link href={`/timeline/${encodeURIComponent(topic.name)}`}>
              <Button variant="outline" size="sm" className="w-full bg-transparent">
                View Timeline
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        ))}
      </div>

      <Button variant="outline" className="w-full mt-4 bg-transparent">
        Create New Timeline
      </Button>
    </div>
  )
}
