import type { ReactNode } from "react"
import { cn } from "cn"

export type ReceiptVariant = "success" | "refund" | "failed" | "cancelled"

const MARK_STYLES: Record<ReceiptVariant, string> = {
  success: "bg-st-confirmed-bg text-st-confirmed",
  refund: "bg-st-refund-bg text-st-refund",
  failed: "bg-st-cancelled-bg text-st-cancelled",
  cancelled: "bg-st-cancelled-bg text-st-cancelled",
}

/** Receipt card centred on a surface background, used by every payment result page. */
export function ReceiptCard({
  variant,
  icon,
  title,
  description,
  lines,
  actions,
}: {
  variant: ReceiptVariant
  icon: ReactNode
  title: string
  description: ReactNode
  lines: { label: string; value: ReactNode }[]
  actions: ReactNode
}) {
  return (
    <div className="bg-surface">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-center px-4 py-14 sm:px-6 lg:px-10 lg:py-24">
        <section aria-labelledby="receipt-title" className="grid w-full max-w-[480px] gap-4 rounded-[20px] border bg-card p-6 shadow-sm tabular-nums sm:p-8">
          <span aria-hidden className={cn("grid size-14 place-items-center rounded-full [&_svg]:size-6", MARK_STYLES[variant])}>
            {icon}
          </span>
          <h1 id="receipt-title" className="text-[26px] leading-tight font-semibold tracking-tight">
            {title}
          </h1>
          <p className="text-muted-foreground">{description}</p>
          {lines.length > 0 && (
            <dl className="divide-y overflow-hidden rounded-xl border">
              {lines.map((line) => (
                <div key={line.label} className="flex items-center justify-between gap-4 px-3.5 py-2.5 text-sm">
                  <dt className="shrink-0 text-muted-foreground">{line.label}</dt>
                  <dd className="min-w-0 text-right font-medium break-all">{line.value}</dd>
                </div>
              ))}
            </dl>
          )}
          <div className="mt-1 flex flex-wrap gap-2">{actions}</div>
        </section>
      </div>
    </div>
  )
}
