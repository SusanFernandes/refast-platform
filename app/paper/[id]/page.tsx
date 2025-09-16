import { Header } from "@/components/header"
import { PaperDetails } from "@/components/paper-details"
import { SummarizationPanel } from "@/components/summarization-panel"
import { ChatbotPanel } from "@/components/chatbot-panel"
import { FiguresPanel } from "@/components/figures-panel"
import { SimilarPapers } from "@/components/similar-papers"

interface PaperPageProps {
  params: {
    id: string
  }
}

export default function PaperPage({ params }: PaperPageProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <PaperDetails paperId={params.id} />
            <SummarizationPanel paperId={params.id} />
            <FiguresPanel paperId={params.id} />
          </div>
          <div className="space-y-6">
            <ChatbotPanel paperId={params.id} />
            <SimilarPapers paperId={params.id} />
          </div>
        </div>
      </main>
    </div>
  )
}
