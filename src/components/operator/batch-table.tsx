"use client"

import Image from "next/image"
import { BatchActions } from "@/components/operator/batch-actions"
import { StatusBadge } from "@/components/shared/status-badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { formatDate, tk } from "@/lib/format"
import type { Batch, Crop } from "@/types"

export const soldOf = (b: Batch) => b.soldKg ?? b.totalKg - b.availableKg

function SoldBar({ batch }: { batch: Batch }) {
  const sold = soldOf(batch)
  const pct = batch.totalKg > 0 ? Math.min(100, Math.round((sold / batch.totalKg) * 100)) : 0
  return (
    <div className="min-w-36">
      <p className="mb-1.5 text-[13px] tabular-nums">
        {sold.toLocaleString("en-IN")} / {batch.totalKg.toLocaleString("en-IN")} kg
      </p>
      <div className="h-1.5 overflow-hidden rounded-full bg-muted" role="img" aria-label={`${pct}% sold`}>
        <div className="h-full rounded-full bg-primary" style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}

function Thumb({ batch }: { batch: Batch }) {
  return (
    <span className="relative size-11 shrink-0 overflow-hidden rounded-lg bg-muted">
      <Image src={batch.image} alt="" fill sizes="44px" className="object-cover" />
    </span>
  )
}

/** Operator batch list: table on desktop, cards on phones. `compact` shows only the View orders action. */
export function BatchTable({
  batches,
  crops = [],
  onChanged,
  compact = false,
}: {
  batches: Batch[]
  crops?: Crop[]
  onChanged: () => void
  compact?: boolean
}) {
  return (
    <>
      <div className="hidden overflow-x-auto md:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Batch</TableHead>
              <TableHead>Crop</TableHead>
              <TableHead>Harvest</TableHead>
              <TableHead>Sold / total</TableHead>
              <TableHead className="text-right">Price/kg</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {batches.map((b) => (
              <TableRow key={b._id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Thumb batch={b} />
                    <div className="min-w-0">
                      <p className="max-w-56 truncate font-medium whitespace-normal">{b.title}</p>
                      <p className="text-[13px] text-muted-foreground">{b.district}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>{b.cropName}</TableCell>
                <TableCell className="tabular-nums">{formatDate(b.harvestDate)}</TableCell>
                <TableCell>
                  <SoldBar batch={b} />
                </TableCell>
                <TableCell className="text-right tabular-nums">{tk(b.pricePerKg)}</TableCell>
                <TableCell>
                  <StatusBadge status={b.status} />
                </TableCell>
                <TableCell>
                  <BatchActions batch={b} crops={crops} onChanged={onChanged} compact={compact} />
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
              <Thumb batch={b} />
              <div className="min-w-0 flex-1">
                <p className="leading-snug font-medium">{b.title}</p>
                <p className="mt-0.5 text-[13px] text-muted-foreground">
                  {b.cropName} · {b.district}
                </p>
              </div>
              <StatusBadge status={b.status} />
            </div>
            <div className="mt-3">
              <SoldBar batch={b} />
            </div>
            <div className="mt-3 flex items-center justify-between gap-3 text-sm">
              <span className="text-muted-foreground">
                Harvest <span className="text-foreground tabular-nums">{formatDate(b.harvestDate)}</span>
              </span>
              <span className="font-medium tabular-nums">{tk(b.pricePerKg)}/kg</span>
            </div>
            <div className="mt-3 border-t pt-3">
              <BatchActions batch={b} crops={crops} onChanged={onChanged} compact={compact} />
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}
