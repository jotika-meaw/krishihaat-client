import { headers } from "next/headers"
import { DashboardShell } from "@/components/layout/dashboard-shell"
import { requireRole } from "@/lib/session"

// Every dashboard route needs a session; role-specific layouts below narrow it further.
export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const path = (await headers()).get("x-pathname") ?? "/dashboard"
  const session = await requireRole(undefined, path)
  const role = ((session.user as { role?: string }).role ?? "user") as "user" | "operator" | "admin"
  return <DashboardShell role={role}>{children}</DashboardShell>
}
