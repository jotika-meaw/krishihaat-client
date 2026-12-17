"use client"

import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Suspense } from "react"
import { OrderTable } from "@/components/buyer/order-table"
import { buttonVariants } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { EmptyState } from "@/components/shared/empty-state"
import { PageHeader } from "@/components/shared/page-header"
import { formatDate, tk } from "@/lib/format"
import { useAuthQuery } from "@/lib/use-api"
import type { Order } from "@/types"
import { cn } from "cn"

const FILTERS = [
  { value: "", label: "All" },
  { value: "confirmed", label: "Confirmed" },
  { value: "dispatched", label: "Dispatched" },
  { value: "delivered", label: "Delivered" },
  { value: "cancelled", label: "Cancelled" },
  { value: "failed", label: "Failed" },
] as const

type FilterValue = (typeof FILTERS)[number]["value"]

function OrdersSkeleton() {
  return (
    <div className="space-y-3 rounded-[12px] border bg-card p-4 shadow-xs" aria-busy="true" aria-label="Loading your orders">
      <Skeleton className="h-10 w-full" />
      <Skeleton className="h-16 w-full" />
      <Skeleton className="h-16 w-full" />
      <Skeleton className="h-16 w-full" />
    </div>
  )
}

function OrdersContent() {
  const searchParams = useSearchParams()
  const rawStatus = searchParams.get("status") ?? ""
  const status: FilterValue = FILTERS.some((f) => f.value === rawStatus) ? (rawStatus as FilterValue) : ""
  const activeFilter = FILTERS.find((f) => f.value === status)

  const { data: orders, loading, error, reload } = useAuthQuery<Order[]>("/orders/my", status ? { status } : undefined)
  const list = orders ?? []
  const totalKg = list.reduce((sum, o) => sum + o.quantityKg, 0)
  const totalPaid = list.reduce((sum, o) => sum + o.totalAmount, 0)

  return (
    <>
      <PageHeader title="My orders" description="Every pre-order you have placed, newest first." />

      <div
        role="group"
        aria-label="Filter by status"
        className="inline-flex max-w-full flex-wrap gap-0.5 rounded-[10px] bg-muted p-[3px]"
      >
        {FILTERS.map((filter) => {
          const active = filter.value === status
          return (
            <Link
              key={filter.value}
              href={filter.value ? `/dashboard/user/orders?status=${filter.value}` : "/dashboard/user/orders"}
              aria-current={active ? "page" : undefined}
              className={cn(
                "inline-flex h-8 items-center rounded-[7px] px-3 text-[13.5px] font-medium text-muted-foreground transition-colors hover:text-foreground",
                active && "bg-background text-foreground shadow-xs ring-1 ring-border",
              )}
            >
              {filter.label}
            </Link>
          )
        })}
      </div>

      <section className="overflow-hidden rounded-[12px] border bg-card shadow-xs" aria-label="Your orders">
        {loading && !orders ? (
          <OrdersSkeleton />
        ) : error && !orders ? (
          <EmptyState
            title="We couldn't load your orders"
            description={error}
            action={
              <button type="button" onClick={() => void reload()} className={buttonVariants({ variant: "outline", size: "sm" })}>
                Try again
              </button>
            }
          />
        ) : list.length > 0 ? (
          <>
            <OrderTable orders={list} />
            <div className="flex flex-wrap items-center justify-between gap-2 border-t px-5 py-3 text-[13px] text-muted-foreground">
              <span>
                {list.length} {list.length === 1 ? "order" : "orders"}
                {status && activeFilter ? ` · ${activeFilter.label.toLowerCase()}` : ""} · {totalKg} kg in total
              </span>
              <span className="tabular-nums">
                Ordered total: <b className="font-semibold text-foreground">{tk(totalPaid)}</b>
              </span>
            </div>
          </>
        ) : (
          <EmptyState
            title={status && activeFilter ? `No ${activeFilter.label.toLowerCase()} orders yet` : "No orders yet"}
            description={
              status
                ? "When an order reaches this stage, it will show up here. Meanwhile, there are fresh harvests to pre-order."
                : "You have not pre-ordered anything yet. Browse open batches and book your kilos before the harvest date."
            }
            action={
              <Link href="/batches" className={buttonVariants()}>
                Browse harvests
              </Link>
            }
          />
        )}
      </section>

      {list.length > 0 && (
        <p className="sr-only">
          Latest order: {list[0].batchTitle}, harvested {formatDate(list[0].harvestDate)}.
        </p>
      )}
    </>
  )
}

export default function MyOrdersPage() {
  return (
    <Suspense
      fallback={
        <>
          <PageHeader title="My orders" description="Every pre-order you have placed, newest first." />
          <OrdersSkeleton />
        </>
      }
    >
      <OrdersContent />
    </Suspense>
  )
}
