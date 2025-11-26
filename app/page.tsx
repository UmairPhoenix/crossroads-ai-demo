import { AIImportDemo } from "@/components/ai-import-demo"

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-slate-900">Crossroads AI Import Demo</h1>
          <p className="text-slate-600 mt-2">AI-powered property data extraction and form filling</p>
        </header>
        <AIImportDemo />
      </div>
    </main>
  )
}
