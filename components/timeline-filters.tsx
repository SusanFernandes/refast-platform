"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Filter, X } from "lucide-react"

export function TimelineFilters() {
  const [filters, setFilters] = useState({
    subdomain: "",
    impactLevel: "",
    timeRange: "",
  })
  const [activeFilters, setActiveFilters] = useState<string[]>([])

  const addFilter = (type: string, value: string) => {
    const filterLabel = `${type}: ${value}`
    if (!activeFilters.includes(filterLabel)) {
      setActiveFilters([...activeFilters, filterLabel])
    }
  }

  const removeFilter = (filter: string) => {
    setActiveFilters(activeFilters.filter((f) => f !== filter))
  }

  const clearAllFilters = () => {
    setActiveFilters([])
    setFilters({ subdomain: "", impactLevel: "", timeRange: "" })
  }

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center">
          <Filter className="w-5 h-5 mr-2" />
          Timeline Filters
        </h3>
        {activeFilters.length > 0 && (
          <Button variant="outline" size="sm" onClick={clearAllFilters}>
            Clear All
          </Button>
        )}
      </div>

      <div className="flex flex-wrap gap-4 mb-4">
        <Select
          value={filters.subdomain}
          onValueChange={(value) => {
            setFilters({ ...filters, subdomain: value })
            addFilter("Subdomain", value)
          }}
        >
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Subdomain" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="computer-vision">Computer Vision</SelectItem>
            <SelectItem value="nlp">Natural Language Processing</SelectItem>
            <SelectItem value="robotics">Robotics</SelectItem>
            <SelectItem value="ml-theory">ML Theory</SelectItem>
            <SelectItem value="deep-learning">Deep Learning</SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={filters.impactLevel}
          onValueChange={(value) => {
            setFilters({ ...filters, impactLevel: value })
            addFilter("Impact", value)
          }}
        >
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Impact Level" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="high">High Impact</SelectItem>
            <SelectItem value="medium">Medium Impact</SelectItem>
            <SelectItem value="emerging">Emerging</SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={filters.timeRange}
          onValueChange={(value) => {
            setFilters({ ...filters, timeRange: value })
            addFilter("Time Range", value)
          }}
        >
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Time Range" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="2020-2024">2020-2024</SelectItem>
            <SelectItem value="2015-2019">2015-2019</SelectItem>
            <SelectItem value="2010-2014">2010-2014</SelectItem>
            <SelectItem value="all">All Time</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {activeFilters.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {activeFilters.map((filter, index) => (
            <Badge key={index} variant="secondary" className="flex items-center gap-1">
              {filter}
              <button onClick={() => removeFilter(filter)}>
                <X className="w-3 h-3" />
              </button>
            </Badge>
          ))}
        </div>
      )}
    </div>
  )
}
