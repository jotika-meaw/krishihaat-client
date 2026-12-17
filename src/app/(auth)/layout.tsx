import { redirect } from "next/navigation"
import { dashboardPath } from "@/lib/constants"
import { getSession } from "@/lib/session"

/** Logged-in users never see login/register — send them to their dashboard. */
export default async function AuthLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession()
  if (session) {
    const role = (session.user as { role?: string }).role
    redirect(dashboardPath(role))
  }
  return <div className="min-h-dvh bg-background">{children}</div>
}
