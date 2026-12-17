import { ChevronLeft, ChevronRight } from "lucide-react"
import Link from "next/link"
import { cn } from "cn"

/** Previous / page numbers / Next. Either links (hrefFor) or buttons (onPage). */
export function Pager({ page, totalPages, hrefFor, onPage }: { page: number; totalPages: number; hrefFor?: (p: number) => string; onPage?: (p: number) => void }) {
  if (totalPages <= 1) return null
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
  const item = (p: number, label: React.ReactNode, opts: { current?: boolean; disabled?: boolean; aria?: string } = {}) => {
    const cls = cn(
      "inline-flex h-9 min-w-9 items-center justify-center gap-1 rounded-lg px-3 text-sm font-medium transition-colors hover:bg-muted",
      opts.current && "bg-background shadow-xs ring-1 ring-border hover:bg-background",
      opts.disabled && "pointer-events-none text-muted-foreground/50",
    )
    if (hrefFor) return <Link key={String(label) + p} href={hrefFor(p)} className={cls} aria-current={opts.current ? "page" : undefined} aria-label={opts.aria} scroll={false}>{label}</Link>
    return <button key={String(label) + p} type="button" className={cls} onClick={() => onPage?.(p)} aria-current={opts.current ? "page" : undefined} aria-label={opts.aria} disabled={opts.disabled}>{label}</button>
  }
  return (
    <nav aria-label="Pagination" className="flex flex-wrap items-center gap-1">
      {item(page - 1, <><ChevronLeft className="size-4" /> <span className="hidden sm:inline">Previous</span></>, { disabled: page <= 1, aria: "Previous page" })}
      {pages.map((p, i) => (
        <span key={p} className="contents">
          {i > 0 && p - pages[i - 1]! > 1 && <span className="px-1 text-muted-foreground">…</span>}
          {item(p, p, { current: p === page })}
        </span>
      ))}
      {item(page + 1, <><span className="hidden sm:inline">Next</span> <ChevronRight className="size-4" /></>, { disabled: page >= totalPages, aria: "Next page" })}
    </nav>
  )
}
