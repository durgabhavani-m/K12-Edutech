import React, { Suspense } from "react"
import ResetPasswordClient from "./ResetPasswordClient"

// Server wrapper: accept the app-router params and forward the role to a
// client component which uses `useSearchParams` and interactivity.
export default function ResetPasswordPage(props: any) {
  const role = props?.params?.role || "student"
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <ResetPasswordClient role={role} />
    </Suspense>
  )
}
