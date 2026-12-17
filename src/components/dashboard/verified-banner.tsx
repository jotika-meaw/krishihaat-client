import { Clock } from "lucide-react"

/** Amber notice shown to farmer groups that are waiting for admin verification. */
export function VerifiedBanner() {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-st-pending/30 bg-st-pending-bg p-4">
      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-background text-st-pending ring-1 ring-st-pending/25">
        <Clock className="size-4.5" aria-hidden />
      </span>
      <div>
        <p className="font-medium text-st-pending">Your account is waiting for admin verification.</p>
        <p className="mt-0.5 text-sm text-foreground/75">
          You can create batches after you are verified. We usually review new farmer groups within a day.
        </p>
      </div>
    </div>
  )
}
