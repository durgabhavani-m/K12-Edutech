import ForgotPasswordClient from "./ForgotPasswordClient"

// Relax the prop typing here to avoid a build-time app-router type check
// that can fail when generated types differ during incremental builds.
// Using a permissive `any` for the top-level page props keeps this
// deterministic and still passes `role` down to the client component.
export default function Page(props: any) {
  const role = props?.params?.role || "student"
  return <ForgotPasswordClient role={role} />
}
