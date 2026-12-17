"use client"

import NumberFlow from "@number-flow/react"
import { Skeleton } from "@/components/ui/skeleton"

/** Dashboard figure. Numbers animate with NumberFlow; `currency` shows ৳ with Bangladeshi grouping. */
export function StatCard({ label, value, hint, unit, currency, loading }: { label: string; value?: number; hint?: string; unit?: string; currency?: boolean; loading?: boolean }) {
  return (
    <div className="rounded-xl border bg-card p-5 shadow-xs">
      <p className="text-[13px] font-medium text-muted-foreground">{label}</p>
      {loading || value === undefined ? (
        <Skeleton className="mt-3 h-8 w-24" />
      ) : (
        <p className="mt-2 text-2xl font-semibold tracking-tighter whitespace-nowrap tabular-nums sm:text-3xl">
          {currency && "৳"}
          <NumberFlow value={value} locales="en-IN" />
          {unit && <small className="ml-1 text-base font-medium tracking-normal text-muted-foreground">{unit}</small>}
        </p>
      )}
      {hint && <p className="mt-1.5 text-xs text-muted-foreground">{hint}</p>}
    </div>
  )
}

export function StatGrid({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">{children}</div>
}
