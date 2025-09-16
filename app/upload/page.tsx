import { Header } from "@/components/header"
import { UploadSection } from "@/components/upload-section"

export default function UploadPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Upload Your Research Paper</h1>
            <p className="text-lg text-gray-600">
              Upload a PDF or provide an arXiv link to get started with AI-powered summarization
            </p>
          </div>
          <UploadSection />
        </div>
      </main>
    </div>
  )
}
