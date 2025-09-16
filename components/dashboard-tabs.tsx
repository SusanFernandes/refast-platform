"use client"

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FileText, Bookmark, MessageSquare, TimerIcon as Timeline } from "lucide-react"

export function DashboardTabs() {
  return (
    <Tabs defaultValue="all" className="w-full">
      <TabsList className="grid w-full grid-cols-4">
        <TabsTrigger value="all" className="flex items-center space-x-2">
          <FileText className="w-4 h-4" />
          <span>All Papers</span>
        </TabsTrigger>
        <TabsTrigger value="bookmarked" className="flex items-center space-x-2">
          <Bookmark className="w-4 h-4" />
          <span>Bookmarked</span>
        </TabsTrigger>
        <TabsTrigger value="chats" className="flex items-center space-x-2">
          <MessageSquare className="w-4 h-4" />
          <span>Recent Chats</span>
        </TabsTrigger>
        <TabsTrigger value="timelines" className="flex items-center space-x-2">
          <Timeline className="w-4 h-4" />
          <span>Timeline Topics</span>
        </TabsTrigger>
      </TabsList>
    </Tabs>
  )
}
