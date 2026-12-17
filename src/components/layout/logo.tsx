import Link from "next/link"
import { cn } from "cn"

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={cn("size-7 shrink-0", className)}>
      <rect width="32" height="32" rx="9" className="fill-primary" />
      <path d="M16 25V13" className="stroke-primary-foreground" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M16 18c-4.2 0-7-2.9-7-7.5 4.2 0 7 2.9 7 7.5Zm0-2.5c3.6 0 6-2.5 6-6.5-3.6 0-6 2.5-6 6.5Z"
        className="fill-primary-foreground"
      />
    </svg>
  )
}

/** Same size and style on every page (navbar, footer, sidebar, auth). */
export function Logo({ className, href = "/" }: { className?: string; href?: string }) {
  return (
    <Link href={href} className={cn("inline-flex items-center gap-2 text-lg font-semibold tracking-tight", className)}>
      <LogoMark />
      <span>KrishiHaat</span>
    </Link>
  )
}
