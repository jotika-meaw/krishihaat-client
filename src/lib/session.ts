import "server-only"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { auth } from "@/lib/auth"
import { dashboardPath } from "@/lib/constants"

export async function getSession() {
  return auth.api.getSession({ headers: await headers() })
}

/** For dashboard layouts: logged-out users go to /login, other roles go to their own dashboard. */
export async function requireRole(role?: "user" | "operator" | "admin", from = "/dashboard") {
  const session = await getSession()
  if (!session) redirect(`/login?redirect=${encodeURIComponent(from)}`)
  const userRole = (session.user as { role?: string }).role ?? "user"
  if (role && userRole !== role) redirect(dashboardPath(userRole))
  return session
}
