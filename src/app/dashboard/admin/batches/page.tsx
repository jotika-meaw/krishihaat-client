"use client"

import Image from "next/image"
import { useState } from "react"
import { FilterTabs } from "@/components/dashboard/filter-tabs"
import { Panel } from "@/components/dashboard/panel"
import { EmptyState } from "@/components/shared/empty-state"
import { PageHeader } from "@/components/shared/page-header"
import { Pager } from "@/components/shared/pager"
import { StatusBadge } from "@/components/shared/status-badge"
import { Skeleton } from "@/components/ui/skeleton"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { formatDate } from "@/lib/format"
import { useAuthQuery } from "@/lib/use-api"
import type { Batch, PageMeta } from "@/types"

type BatchesMeta = PageMeta & { statusCounts?: Record<string, number> }
const LIMIT = 10

export default function AdminBatchesPage() {
  const [status, setStatus] = useState("all")
  const [page, setPage] = useState(1)

  const q = useAuthQuery<Batch[]>("/admin/batches", {
    status: status === "all" ? undefined : status,
    page,
    limit: LIMIT,
  })
  const batches = q.data ?? []
  const meta = q.meta as BatchesMeta | undefined
  const counts = meta?.statusCounts
  const total = meta?.total ?? batches.length
  const showingFrom = total === 0 ? 0 : (page - 1) * LIMIT + 1
  const showingTo = Math.min(total, page * LIMIT)

  const changeStatus = (v: string) => {
    setStatus(v)
    setPage(1)
  }

  const soldText = (b: Batch) => {
    const sold = b.soldKg ?? b.totalKg - b.availableKg
    return `${sold.toLocaleString("en-IN")} / ${b.totalKg.toLocaleString("en-IN")} kg`
  }

  return (
    <div className="space-y-6">
      <PageHeader title="All batches" description="Read-only. Farmer groups change their own batch status." />

      <FilterTabs
        label="Filter batches by status"
        value={status}
        onChange={changeStatus}
        tabs={[
          { value: "all", label: "All", count: counts?.all },
          { value: "open", label: "Open", count: counts?.open },
          { value: "dispatched", label: "Dispatched", count: counts?.dispatched },
          { value: "delivered", label: "Delivered", count: counts?.delivered },
          { value: "cancelled", label: "Cancelled", count: counts?.cancelled },
        ]}
      />

      <Panel
        flush
        footer={
          <>
            <span className="tabular-nums">
              {total > 0 ? `Showing ${showingFrom}–${showingTo} of ${total}` : "0 batches"}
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
        ) : batches.length === 0 ? (
          <EmptyState title="No batches here" description="Nothing matches this filter right now." />
        ) : (
          <>
            <div className="hidden overflow-x-auto md:block">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Batch</TableHead>
                    <TableHead>Operator</TableHead>
                    <TableHead>Crop</TableHead>
                    <TableHead>Harvest</TableHead>
                    <TableHead>Sold / total</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {batches.map((b) => (
                    <TableRow key={b._id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <span className="relative size-11 shrink-0 overflow-hidden rounded-lg bg-muted">
                            <Image src={b.image} alt="" fill sizes="44px" className="object-cover" />
                          </span>
                          <div className="min-w-0">
                            <p className="max-w-60 truncate font-medium whitespace-normal">{b.title}</p>
                            <p className="text-[13px] text-muted-foreground">{b.district}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <p className="font-medium whitespace-normal">{b.farmName}</p>
                        <p className="text-[13px] text-muted-foreground">{b.operatorName}</p>
                      </TableCell>
                      <TableCell>
                        <p className="whitespace-normal">{b.cropName}</p>
                        <p className="text-[13px] text-muted-foreground">{b.category}</p>
                      </TableCell>
                      <TableCell className="tabular-nums">{formatDate(b.harvestDate)}</TableCell>
                      <TableCell className="tabular-nums">{soldText(b)}</TableCell>
                      <TableCell>
                        <StatusBadge status={b.status} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            <ul className="space-y-3 p-4 md:hidden">
              {batches.map((b) => (
                <li key={b._id} className="rounded-xl border bg-card p-4 shadow-xs">
                  <div className="flex items-start gap-3">
                    <span className="relative size-11 shrink-0 overflow-hidden rounded-lg bg-muted">
                      <Image src={b.image} alt="" fill sizes="44px" className="object-cover" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="leading-snug font-medium">{b.title}</p>
                      <p className="mt-0.5 text-[13px] text-muted-foreground">
                        {b.farmName} · {b.cropName}
                      </p>
                    </div>
                    <StatusBadge status={b.status} />
                  </div>
                  <p className="mt-2 text-sm tabular-nums">
                    Harvest {formatDate(b.harvestDate)} · sold {soldText(b)}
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
