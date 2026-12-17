import { cn } from "cn"

/** Card panel (12px radius, 1px border) with an optional header row and footer line. */
export function Panel({
  title,
  action,
  footer,
  children,
  className,
  flush = false,
}: {
  title?: string
  action?: React.ReactNode
  footer?: React.ReactNode
  children: React.ReactNode
  className?: string
  /** Tables sit flush against the panel edges; padded content sets flush=false. */
  flush?: boolean
}) {
  return (
    <section className={cn("overflow-hidden rounded-xl border bg-card shadow-xs", className)}>
      {title && (
        <div className="flex items-center justify-between gap-3 border-b px-5 py-4">
          <h2 className="text-base font-semibold tracking-tight">{title}</h2>
          {action}
        </div>
      )}
      <div className={flush ? undefined : "p-5"}>{children}</div>
      {footer && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t px-5 py-3 text-sm text-muted-foreground">
          {footer}
        </div>
      )}
    </section>
  )
}
