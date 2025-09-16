import { Header } from "@/components/header"
import { TimelineChart } from "@/components/timeline-chart"
import { TimelineFilters } from "@/components/timeline-filters"

interface TimelinePageProps {
  params: {
    topic: string
  }
}

export default function TimelinePage({ params }: TimelinePageProps) {
  const decodedTopic = decodeURIComponent(params.topic)

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Research Timeline: {decodedTopic}</h1>
          <p className="text-gray-600">Visual history of research progress in {decodedTopic}</p>
        </div>
        <TimelineFilters />
        <div className="mt-6">
          <TimelineChart topic={decodedTopic} />
        </div>
      </main>
    </div>
  )
}
