"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Search, X } from "lucide-react"

export function SearchInterface() {
  const [query, setQuery] = useState("")
  const [filters, setFilters] = useState({
    domain: "",
    dateRange: "",
    summaryLength: "",
  })
  const [activeFilters, setActiveFilters] = useState<string[]>([])

  const handleSearch = () => {
    // Implement search logic
    console.log("Searching for:", query, filters)
  }

  const addFilter = (type: string, value: string) => {
    const filterLabel = `${type}: ${value}`
    if (!activeFilters.includes(filterLabel)) {
      setActiveFilters([...activeFilters, filterLabel])
    }
  }

  const removeFilter = (filter: string) => {
    setActiveFilters(activeFilters.filter((f) => f !== filter))
  }

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
      <div className="flex flex-col md:flex-row gap-4 mb-4">
        <div className="flex-1 relative">
          <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <Input
            placeholder="Search papers by meaning, not just keywords..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-10 text-lg h-12"
            onKeyPress={(e) => e.key === "Enter" && handleSearch()}
          />
        </div>
        <Button onClick={handleSearch} size="lg" className="bg-black hover:bg-gray-800">
          Search
        </Button>
      </div>

      <div className="flex flex-wrap gap-4 mb-4">
        <Select
          value={filters.domain}
          onValueChange={(value) => {
            setFilters({ ...filters, domain: value })
            addFilter("Domain", value)
          }}
        >
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Domain" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ai">Artificial Intelligence</SelectItem>
            <SelectItem value="bio">Biology</SelectItem>
            <SelectItem value="physics">Physics</SelectItem>
            <SelectItem value="chemistry">Chemistry</SelectItem>
            <SelectItem value="cs">Computer Science</SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={filters.dateRange}
          onValueChange={(value) => {
            setFilters({ ...filters, dateRange: value })
            addFilter("Date", value)
          }}
        >
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Date Range" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="last-year">Last Year</SelectItem>
            <SelectItem value="last-5-years">Last 5 Years</SelectItem>
            <SelectItem value="last-10-years">Last 10 Years</SelectItem>
            <SelectItem value="all-time">All Time</SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={filters.summaryLength}
          onValueChange={(value) => {
            setFilters({ ...filters, summaryLength: value })
            addFilter("Summary", value)
          }}
        >
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Summary Length" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="short">Short</SelectItem>
            <SelectItem value="medium">Medium</SelectItem>
            <SelectItem value="detailed">Detailed</SelectItem>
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
