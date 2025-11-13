import React, { Suspense } from "react"
import VerifyClient from "./VerifyClient"

// Server wrapper for the verification client UI. Render dynamically so that
// client-only hooks like `useSearchParams` are allowed without prerender.
export const dynamic = 'force-dynamic'

export default function VerifyPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <VerifyClient />
    </Suspense>
  )
}
