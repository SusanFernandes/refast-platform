import { Header } from "@/components/header"
import { SearchInterface } from "@/components/search-interface"
import { SearchResults } from "@/components/search-results"

export default function SearchPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Semantic Paper Search</h1>
            <p className="text-lg text-gray-600">Search papers using meaning, not just keywords</p>
          </div>
          <SearchInterface />
          <SearchResults />
        </div>
      </main>
    </div>
  )
}
