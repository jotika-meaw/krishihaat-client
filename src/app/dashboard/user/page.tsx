"use client"

import { ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { OrderTable } from "@/components/buyer/order-table"
import { buttonVariants } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { EmptyState } from "@/components/shared/empty-state"
import { PageHeader } from "@/components/shared/page-header"
import { StatCard, StatGrid } from "@/components/shared/stat-card"
import { StatusBadge } from "@/components/shared/status-badge"
import { useSession } from "@/lib/auth-client"
import { formatDate } from "@/lib/format"
import { useAuthQuery } from "@/lib/use-api"
import type { Order } from "@/types"

interface BuyerStats {
  totalOrders: number
  activeOrders: number
  totalKgPurchased: number
  totalSpent: number
}

function greetingForHour(hour: number) {
  if (hour < 12) return "Good morning"
  if (hour < 18) return "Good afternoon"
  return "Good evening"
}

export default function BuyerOverviewPage() {
  const { data: session } = useSession()
  const { data: stats, loading: statsLoading, error: statsError, reload: reloadStats } = useAuthQuery<BuyerStats>("/buyer/stats")
  const { data: orders, loading: ordersLoading, reload: reloadOrders } = useAuthQuery<Order[]>("/orders/my")

  const firstName = session?.user?.name?.split(/\s+/)[0]
  const greeting = `${greetingForHour(new Date().getHours())}${firstName ? `, ${firstName}` : ""}`

  const recentOrders = (orders ?? []).slice(0, 4)
  const arrivingNext = [...(orders ?? [])]
    .filter((o) => o.status === "confirmed" || o.status === "dispatched")
    .sort((a, b) => +new Date(a.harvestDate) - +new Date(b.harvestDate))
    .slice(0, 3)

  return (
    <>
      <PageHeader
        title={greeting}
        description="Here is where your pre-orders stand — from confirmed at the farm to dispatched to your door."
      />

      {statsError && !stats ? (
        <section className="rounded-[12px] border bg-card shadow-xs">
          <EmptyState
            title="We couldn't load your stats"
            description={statsError}
            action={
              <button type="button" onClick={() => void reloadStats()} className={buttonVariants({ variant: "outline", size: "sm" })}>
                Try again
              </button>
            }
          />
        </section>
      ) : (
        <StatGrid>
          <StatCard label="Total orders" value={stats?.totalOrders} hint="Every pre-order you have placed" loading={statsLoading} />
          <StatCard label="Active orders" value={stats?.activeOrders} hint="Confirmed or dispatched now" loading={statsLoading} />
          <StatCard label="Kg purchased" value={stats?.totalKgPurchased} unit="kg" hint="Across all farmer groups" loading={statsLoading} />
          <StatCard label="Total spent" value={stats?.totalSpent} currency hint="Valid payments only" loading={statsLoading} />
        </StatGrid>
      )}

      <div className="grid items-start gap-4 xl:grid-cols-[1.6fr_1fr]">
        <section className="overflow-hidden rounded-[12px] border bg-card shadow-xs" aria-label="Recent orders">
          <div className="flex items-center justify-between gap-4 border-b px-5 py-4">
            <h2 className="text-base font-semibold tracking-tight">Recent orders</h2>
            <Link href="/dashboard/user/orders" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline hover:underline-offset-4">
              All orders <ArrowRight className="size-3.5" aria-hidden />
            </Link>
          </div>
          {ordersLoading && !orders ? (
            <div className="space-y-3 p-5" aria-busy="true" aria-label="Loading recent orders">
              <Skeleton className="h-14 w-full" />
              <Skeleton className="h-14 w-full" />
              <Skeleton className="h-14 w-full" />
            </div>
          ) : recentOrders.length > 0 ? (
            <OrderTable orders={recentOrders} />
          ) : (
            <EmptyState
              title="No orders yet"
              description="When you pre-order a harvest, it will show up here with its delivery status."
              action={
                <Link href="/batches" className={buttonVariants()}>
                  Browse harvests
                </Link>
              }
            />
          )}
        </section>

        <section className="overflow-hidden rounded-[12px] border bg-card shadow-xs" aria-label="Arriving next">
          <div className="border-b px-5 py-4">
            <h2 className="text-base font-semibold tracking-tight">Arriving next</h2>
          </div>
          {ordersLoading && !orders ? (
            <div className="space-y-3 p-5" aria-busy="true" aria-label="Loading upcoming orders">
              <Skeleton className="h-11 w-full" />
              <Skeleton className="h-11 w-full" />
            </div>
          ) : arrivingNext.length > 0 ? (
            <ul className="divide-y">
              {arrivingNext.map((order) => (
                <li key={order._id} className="grid grid-cols-[44px_1fr_auto] items-center gap-3 px-5 py-3">
                  <span className="relative block size-11 overflow-hidden rounded-lg bg-muted">
                    {order.image ? <Image src={order.image} alt="" fill sizes="44px" className="object-cover" /> : null}
                  </span>
                  <div className="min-w-0">
                    <strong className="block truncate text-sm font-semibold">
                      {order.cropName}, {order.quantityKg} kg
                    </strong>
                    <span className="block text-xs text-muted-foreground">
                      Harvest {formatDate(order.harvestDate)} · {order.farmName}
                    </span>
                  </div>
                  <StatusBadge status={order.status} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-5 py-6 text-sm text-muted-foreground">
              Nothing is on its way right now. When a batch you ordered is confirmed, it will appear here.
            </p>
          )}
          {orders && orders.length > 0 && (
            <div className="border-t px-5 py-3">
              <button type="button" onClick={() => void reloadOrders()} className="text-[13px] font-medium text-primary hover:underline hover:underline-offset-4">
                Refresh list
              </button>
            </div>
          )}
        </section>
      </div>
    </>
  )
}
