"use client"

import { ArrowRight, Loader2 } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { toast } from "sonner"
import { OrdersPerMonthChart, RevenueByCategoryChart } from "@/components/admin/charts"
import { Panel } from "@/components/dashboard/panel"
import { EmptyState } from "@/components/shared/empty-state"
import { PageHeader } from "@/components/shared/page-header"
import { StatCard, StatGrid } from "@/components/shared/stat-card"
import { UserAvatar } from "@/components/layout/user-menu"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { daysUntil } from "@/lib/format"
import { authApi, useAuthQuery } from "@/lib/use-api"
import type { User } from "@/types"

type AdminStats = {
  totalUsers: number
  totalOperators: number
  operatorsWaiting: number
  totalBatches: number
  openBatches: number
  totalRevenue: number
  revenueByCategory: { category: string; revenue: number }[]
  ordersPerMonth: { month: string; orders: number }[]
}

export default function AdminOverviewPage() {
  const stats = useAuthQuery<AdminStats>("/admin/stats")
  const waitingQuery = useAuthQuery<User[]>("/admin/users", { role: "operator", limit: 50 })
  const [verifyingId, setVerifyingId] = useState<string | null>(null)
  const s = stats.data
  const waiting = (waitingQuery.data ?? []).filter((u) => !u.isVerified).slice(0, 5)
  const revenue = s?.revenueByCategory ?? []
  const orders = s?.ordersPerMonth ?? []
  const topCategory = revenue.reduce<{ category: string; revenue: number } | null>(
    (best, c) => (c.revenue > (best?.revenue ?? -1) ? c : best),
    null,
  )
  const revenueTotal = revenue.reduce((sum, c) => sum + c.revenue, 0)
  const topShare = topCategory && revenueTotal > 0 ? Math.round((topCategory.revenue / revenueTotal) * 100) : 0

  const verify = async (u: User) => {
    const id = u._id ?? u.id
    if (!id) return
    setVerifyingId(id)
    try {
      await authApi(`/admin/users/${id}/verify`, { method: "PATCH", body: { isVerified: true } })
      toast.success(`${u.farmName ?? u.name} is verified`, { description: "They can now post batches." })
      await Promise.all([waitingQuery.reload(), stats.reload()])
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not verify this account.")
    } finally {
      setVerifyingId(null)
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Platform overview"
        description="Figures include valid payments only."
      />

      <StatGrid>
        <StatCard label="Total users" value={s?.totalUsers} hint={s ? `${s.totalOperators} farmer groups among them` : undefined} loading={stats.loading} />
        <StatCard
          label="Operators"
          value={s?.totalOperators}
          hint={`${s?.operatorsWaiting ?? 0} waiting for verification`}
          loading={stats.loading}
        />
        <StatCard label="Total batches" value={s?.totalBatches} hint={`${s?.openBatches ?? 0} open now`} loading={stats.loading} />
        <StatCard label="Total revenue" value={s?.totalRevenue} currency hint="From valid payments" loading={stats.loading} />
      </StatGrid>

      <div className="grid items-start gap-4 xl:grid-cols-3">
        <Panel title="Revenue by crop category" className="xl:col-span-2" footer={
          topCategory ? (
            <span>
              {topCategory.category} brings in {topShare}% of revenue.
            </span>
          ) : undefined
        }>
          {stats.loading ? (
            <Skeleton className="h-64 w-full rounded-lg" />
          ) : revenue.length === 0 ? (
            <EmptyState title="No revenue yet" description="Valid payments by crop category will chart here." />
          ) : (
            <RevenueByCategoryChart data={revenue} />
          )}
        </Panel>

        <Panel
          title="Waiting for verification"
          action={
            <Link href="/dashboard/admin/users?role=operator" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
              All users <ArrowRight className="size-4" />
            </Link>
          }
        >
          {waitingQuery.loading ? (
            <div className="space-y-3">
              {[0, 1, 2].map((i) => (
                <Skeleton key={i} className="h-12 w-full rounded-lg" />
              ))}
            </div>
          ) : waiting.length === 0 ? (
            <p className="py-4 text-sm text-muted-foreground">No farmer groups are waiting. New sign-ups will appear here.</p>
          ) : (
            <ul className="divide-y">
              {waiting.map((u) => {
                const id = u._id ?? u.id ?? ""
                const joinedDays = Math.abs(daysUntil(u.createdAt))
                return (
                  <li key={id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                    <UserAvatar user={{ name: u.farmName ?? u.name, image: u.image }} className="size-10 shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium">{u.farmName ?? u.name}</p>
                      <p className="truncate text-[13px] text-muted-foreground">
                        {u.district ?? "District unknown"} · joined {joinedDays === 0 ? "today" : `${joinedDays} day${joinedDays === 1 ? "" : "s"} ago`}
                      </p>
                    </div>
                    <Button size="xs" onClick={() => void verify(u)} disabled={verifyingId === id}>
                      {verifyingId === id ? <Loader2 className="animate-spin" /> : null}
                      Verify
                    </Button>
                  </li>
                )
              })}
            </ul>
          )}
        </Panel>
      </div>

      <Panel title="Orders per month">
        {stats.loading ? (
          <Skeleton className="h-56 w-full rounded-lg" />
        ) : orders.length === 0 ? (
          <EmptyState title="No orders yet" description="Orders per month will chart here once buyers start pre-ordering." />
        ) : (
          <OrdersPerMonthChart data={orders} />
        )}
      </Panel>
    </div>
  )
}
