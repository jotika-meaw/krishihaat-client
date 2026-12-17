import { cn } from "cn"

/** Friendly empty state with a small field illustration. */
export function EmptyState({ title, description, action, className }: { title: string; description?: string; action?: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex flex-col items-center gap-3 px-6 py-14 text-center", className)}>
      <svg viewBox="0 0 180 120" aria-hidden className="mb-1 h-24 w-36">
        <path d="M10 100h160" className="stroke-primary" strokeWidth="2" />
        <path d="M20 100c10-14 20-14 30 0M60 100c10-14 20-14 30 0M100 100c10-14 20-14 30 0M140 100c10-14 20-14 30 0" className="stroke-primary/30" strokeWidth="2" fill="none" />
        <path d="M90 100V52" className="stroke-primary" strokeWidth="2" />
        <path d="M90 66c-10-1-16-7-17-17 10 1 16 7 17 17Zm0 0c10-1 16-7 17-17-10 1-16 7-17 17Z" className="fill-primary" />
        <circle cx="146" cy="30" r="12" fill="none" className="stroke-primary/30" strokeWidth="2" />
      </svg>
      <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
      {description && <p className="max-w-md text-sm text-muted-foreground">{description}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  )
}
