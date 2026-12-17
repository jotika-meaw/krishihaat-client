import { cn } from "cn"

const STYLES: Record<string, { label: string; cls: string }> = {
  open: { label: "Open", cls: "bg-st-open-bg text-st-open" },
  pending: { label: "Pending", cls: "bg-st-pending-bg text-st-pending" },
  unpaid: { label: "Unpaid", cls: "bg-st-pending-bg text-st-pending" },
  confirmed: { label: "Confirmed", cls: "bg-st-confirmed-bg text-st-confirmed" },
  paid: { label: "Paid", cls: "bg-st-confirmed-bg text-st-confirmed" },
  VALID: { label: "Valid", cls: "bg-st-confirmed-bg text-st-confirmed" },
  dispatched: { label: "Dispatched", cls: "bg-st-dispatched-bg text-st-dispatched" },
  delivered: { label: "Delivered", cls: "bg-st-delivered-bg text-st-delivered" },
  cancelled: { label: "Cancelled", cls: "bg-st-cancelled-bg text-st-cancelled" },
  failed: { label: "Failed", cls: "bg-st-cancelled-bg text-st-cancelled" },
  FAILED: { label: "Failed", cls: "bg-st-cancelled-bg text-st-cancelled" },
  CANCELLED: { label: "Cancelled", cls: "bg-muted text-muted-foreground" },
  refund_pending: { label: "Refund pending", cls: "bg-st-refund-bg text-st-refund" },
  soldout: { label: "Sold out", cls: "bg-foreground text-background" },
  active: { label: "Active", cls: "bg-st-open-bg text-st-open" },
  inactive: { label: "Inactive", cls: "bg-muted text-muted-foreground" },
  verified: { label: "Verified", cls: "bg-st-confirmed-bg text-st-confirmed" },
  waiting: { label: "Waiting", cls: "bg-st-pending-bg text-st-pending" },
}

/** One meaning, one colour, on every page. */
export function StatusBadge({ status, label, className }: { status: string; label?: string; className?: string }) {
  const s = STYLES[status] ?? { label: status, cls: "bg-muted text-muted-foreground" }
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center gap-1.5 rounded-full px-2.5 text-xs font-medium whitespace-nowrap ring-1 ring-current/15 ring-inset",
        s.cls,
        className,
      )}
    >
      <span aria-hidden className="size-1.5 rounded-full bg-current" />
      {label ?? s.label}
    </span>
  )
}
