import React, { Suspense } from "react"
import QuizClient from "./QuizClient"

// Server wrapper for the interactive quiz page. Force dynamic rendering
// so that the client component with `useSearchParams()` renders on-demand
// and does not trigger prerender-time checks.
export const dynamic = 'force-dynamic'

export default function QuizPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-500"></div></div>}>
      <QuizClient />
    </Suspense>
  )
}
