"use client"

import { useState } from "react"
import { FilterTabs } from "@/components/dashboard/filter-tabs"
import { Panel } from "@/components/dashboard/panel"
import { EmptyState } from "@/components/shared/empty-state"
import { PageHeader } from "@/components/shared/page-header"
import { Pager } from "@/components/shared/pager"
import { StatCard, StatGrid } from "@/components/shared/stat-card"
import { StatusBadge } from "@/components/shared/status-badge"
import { Skeleton } from "@/components/ui/skeleton"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { formatDate, tk } from "@/lib/format"
import { GATEWAY_NAME } from "@/lib/payment-gateway"
import { useAuthQuery } from "@/lib/use-api"
import type { PageMeta, Payment } from "@/types"

type PaymentsMeta = PageMeta & { totalValidRevenue?: number }
const LIMIT = 10

const TABS = [
  { value: "all", label: "All" },
  { value: "VALID", label: "Valid" },
  { value: "FAILED", label: "Failed" },
  { value: "CANCELLED", label: "Cancelled" },
]

export default function AdminTransactionsPage() {
  const [status, setStatus] = useState("all")
  const [page, setPage] = useState(1)

  const q = useAuthQuery<Payment[]>("/admin/payments", {
    status: status === "all" ? undefined : status,
    page,
    limit: LIMIT,
  })
  const payments = q.data ?? []
  const meta = q.meta as PaymentsMeta | undefined
  const total = meta?.total ?? payments.length
  const showingFrom = total === 0 ? 0 : (page - 1) * LIMIT + 1
  const showingTo = Math.min(total, page * LIMIT)

  const changeStatus = (v: string) => {
    setStatus(v)
    setPage(1)
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Transactions" description={`Every ${GATEWAY_NAME} attempt, valid or not.`} />

      <StatGrid>
        <StatCard label="Total valid revenue" value={meta?.totalValidRevenue} currency hint="Across all valid payments" loading={q.loading} />
        <StatCard label="Transactions" value={meta?.total} hint={`Every ${GATEWAY_NAME} attempt`} loading={q.loading} />
      </StatGrid>

      <FilterTabs label="Filter transactions by status" value={status} onChange={changeStatus} tabs={TABS} />

      <Panel
        flush
        footer={
          <>
            <span className="tabular-nums">
              {total > 0 ? `Showing ${showingFrom}–${showingTo} of ${total}` : "0 transactions"}
            </span>
            <Pager page={page} totalPages={meta?.totalPages ?? 1} onPage={setPage} />
          </>
        }
      >
        {q.loading ? (
          <div className="space-y-3 p-5">
            {[0, 1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-14 w-full rounded-lg" />
            ))}
          </div>
        ) : payments.length === 0 ? (
          <EmptyState title="No transactions here" description="Nothing matches this filter right now." />
        ) : (
          <>
            <div className="hidden overflow-x-auto lg:block">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Transaction ID</TableHead>
                    <TableHead>Buyer</TableHead>
                    <TableHead>Operator</TableHead>
                    <TableHead>Crop</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    <TableHead>Method</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {payments.map((p) => (
                    <TableRow key={p._id}>
                      <TableCell className="font-mono text-xs whitespace-nowrap">{p.tranId}</TableCell>
                      <TableCell className="max-w-44 truncate">{p.buyerEmail}</TableCell>
                      <TableCell className="max-w-44 truncate text-muted-foreground">{p.operatorEmail}</TableCell>
                      <TableCell>
                        <p className="font-medium whitespace-normal">{p.cropName}</p>
                        {p.batchTitle && <p className="max-w-52 truncate text-[13px] text-muted-foreground">{p.batchTitle}</p>}
                      </TableCell>
                      <TableCell className="text-right tabular-nums">{tk(p.amount)}</TableCell>
                      <TableCell>{p.cardType ?? "—"}</TableCell>
                      <TableCell>
                        <StatusBadge status={p.status} />
                      </TableCell>
                      <TableCell className="tabular-nums">{formatDate(p.createdAt)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            <ul className="space-y-3 p-4 lg:hidden">
              {payments.map((p) => (
                <li key={p._id} className="rounded-xl border bg-card p-4 shadow-xs">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate font-medium">{p.cropName}</p>
                      <p className="font-mono text-xs text-muted-foreground">{p.tranId}</p>
                    </div>
                    <StatusBadge status={p.status} />
                  </div>
                  <p className="mt-2 text-sm tabular-nums">
                    <b className="font-semibold">{tk(p.amount)}</b>
                    <span className="text-muted-foreground"> · {p.cardType ?? "—"} · {formatDate(p.createdAt)}</span>
                  </p>
                  <p className="mt-1 text-[13px] text-muted-foreground">
                    Buyer {p.buyerEmail} · Operator {p.operatorEmail}
                  </p>
                </li>
              ))}
            </ul>
          </>
        )}
      </Panel>
    </div>
  )
}
