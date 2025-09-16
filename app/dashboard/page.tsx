import { Header } from "@/components/header"
import { DashboardTabs } from "@/components/dashboard-tabs"
import { PaperLibrary } from "@/components/paper-library"
import { TimelineTopics } from "@/components/timeline-topics"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-600">Manage your research papers and timeline topics</p>
        </div>
        <DashboardTabs />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
          <div className="lg:col-span-2">
            <PaperLibrary />
          </div>
          <div>
            <TimelineTopics />
          </div>
        </div>
      </main>
    </div>
  )
}
