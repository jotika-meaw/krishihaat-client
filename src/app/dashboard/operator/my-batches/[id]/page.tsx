"use client"

import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { Panel } from "@/components/dashboard/panel"
import { BatchActions } from "@/components/operator/batch-actions"
import { EmptyState } from "@/components/shared/empty-state"
import { PageHeader } from "@/components/shared/page-header"
import { StatCard, StatGrid } from "@/components/shared/stat-card"
import { StatusBadge } from "@/components/shared/status-badge"
import { buttonVariants } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { formatDate, initials, tk } from "@/lib/format"
import { useAuthQuery } from "@/lib/use-api"
import type { Batch, Order } from "@/types"

type BatchOrdersData = {
  batch: Batch
  orders: Order[]
  summary: { totalOrders: number; kgSold: number; kgLeft: number; revenue: number }
}

export default function BatchOrdersPage() {
  const { id } = useParams<{ id: string }>()
  const q = useAuthQuery<BatchOrdersData>(`/batches/${id}/orders`)
  const data = q.data
  const batch = data?.batch
  const orders = data?.orders ?? []
  const paidCount = orders.filter((o) => o.paymentStatus === "paid").length

  return (
    <div className="space-y-6">
      <Link
        href="/dashboard/operator/my-batches"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
      >
        <ArrowLeft className="size-4" /> My batches
      </Link>

      {q.loading && !data ? (
        <>
          <Skeleton className="h-10 w-2/3" />
          <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
            {[0, 1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-28 rounded-xl" />
            ))}
          </div>
          <Skeleton className="h-72 w-full rounded-xl" />
        </>
      ) : !batch ? (
        <EmptyState
          title="Batch not found"
          description="This batch may have been removed, or the link is wrong."
          action={
            <Link href="/dashboard/operator/my-batches" className={buttonVariants({ variant: "outline" })}>
              Back to my batches
            </Link>
          }
        />
      ) : (
        <>
          <PageHeader
            title={batch.title}
            description={`Harvest ${formatDate(batch.harvestDate)} · ${tk(batch.pricePerKg)}/kg · min ${batch.minOrderKg} kg`}
            actions={<StatusBadge status={batch.status} />}
          />

          <StatGrid>
            <StatCard label="Total orders" value={data?.summary.totalOrders} hint={`${paidCount} paid`} loading={q.loading} />
            <StatCard label="Kg sold" value={data?.summary.kgSold} unit="kg" hint="Confirmed orders only" loading={q.loading} />
            <StatCard label="Kg left" value={data?.summary.kgLeft} unit="kg" hint={`Of ${batch.totalKg.toLocaleString("en-IN")} kg`} loading={q.loading} />
            <StatCard label="Revenue" value={data?.summary.revenue} currency hint="Valid payments" loading={q.loading} />
          </StatGrid>

          <Panel
            title="Buyers"
            flush
            action={<BatchActions batch={batch} variant="page" paidOrdersCount={paidCount} onChanged={() => void q.reload()} />}
            footer={orders.length > 0 ? <span>{orders.length} orders</span> : undefined}
          >
            {orders.length === 0 ? (
              <EmptyState
                title="No orders yet"
                description="When buyers pre-order from this batch, their names, delivery details and payments will show up here."
              />
            ) : (
              <>
                <div className="hidden overflow-x-auto md:block">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Buyer</TableHead>
                        <TableHead>Phone</TableHead>
                        <TableHead>Delivery</TableHead>
                        <TableHead className="text-right">Kg</TableHead>
                        <TableHead className="text-right">Amount</TableHead>
                        <TableHead>Order</TableHead>
                        <TableHead>Payment</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {orders.map((o) => (
                        <TableRow key={o._id}>
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-tint text-xs font-semibold text-primary">
                                {initials(o.buyerName)}
                              </span>
                              <span className="font-medium whitespace-normal">{o.buyerName}</span>
                            </div>
                          </TableCell>
                          <TableCell className="tabular-nums">{o.buyerPhone}</TableCell>
                          <TableCell>
                            <p className="font-medium whitespace-normal">{o.deliveryDistrict}</p>
                            <p className="text-[13px] font-normal whitespace-normal text-muted-foreground">{o.deliveryAddress}</p>
                          </TableCell>
                          <TableCell className="text-right tabular-nums">{o.quantityKg}</TableCell>
                          <TableCell className="text-right tabular-nums">{tk(o.totalAmount)}</TableCell>
                          <TableCell>
                            <StatusBadge status={o.status} />
                          </TableCell>
                          <TableCell>
                            <StatusBadge status={o.paymentStatus} />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                <ul className="space-y-3 p-4 md:hidden">
                  {orders.map((o) => (
                    <li key={o._id} className="rounded-xl border bg-card p-4 shadow-xs">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-medium">{o.buyerName}</p>
                          <p className="text-[13px] text-muted-foreground tabular-nums">{o.buyerPhone}</p>
                        </div>
                        <span className="flex flex-col items-end gap-1">
                          <StatusBadge status={o.status} />
                          <StatusBadge status={o.paymentStatus} />
                        </span>
                      </div>
                      <p className="mt-2 text-sm">
                        <span className="font-medium">{o.deliveryDistrict}</span>
                        <span className="text-muted-foreground"> · {o.deliveryAddress}</span>
                      </p>
                      <p className="mt-2 text-sm tabular-nums">
                        {o.quantityKg} kg · <b className="font-semibold">{tk(o.totalAmount)}</b>
                      </p>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </Panel>
        </>
      )}
    </div>
  )
}
