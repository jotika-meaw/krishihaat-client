"use client"

import { Menu, X } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { buttonVariants } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { useSession } from "@/lib/auth-client"
import { cn } from "cn"
import { Logo } from "./logo"
import { ThemeToggle } from "./theme-toggle"
import { UserMenu } from "./user-menu"

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/batches", label: "Harvest batches" },
  { href: "/assistant", label: "Harvest assistant" },
  { href: "/about", label: "About" },
]

const isActive = (path: string, href: string) => (href === "/" ? path === "/" : path.startsWith(href))

/** Sticky navbar: active route highlighted, user menu when logged in, sheet menu on mobile. */
export function Navbar() {
  const pathname = usePathname()
  const { data: session, isPending } = useSession()
  const [open, setOpen] = useState(false)
  const user = session?.user

  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto grid h-16 max-w-7xl grid-cols-[1fr_auto] items-center gap-4 px-4 sm:px-6 lg:grid-cols-[1fr_auto_1fr] lg:px-10">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(pathname, l.href) ? "page" : undefined}
              className="rounded-lg px-3 py-2 text-[14.5px] font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground aria-[current=page]:bg-muted aria-[current=page]:text-foreground"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center justify-end gap-1.5">
          <ThemeToggle />
          {isPending ? (
            <div className="size-9 animate-pulse rounded-full bg-muted" />
          ) : user ? (
            <UserMenu user={user} />
          ) : (
            <div className="hidden gap-1.5 sm:flex">
              <Link href="/login" className={buttonVariants({ variant: "ghost" })}>Log in</Link>
              <Link href="/register" className={buttonVariants()}>Register</Link>
            </div>
          )}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "lg:hidden")} aria-label="Open menu">
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="right" className="w-full max-w-sm p-0" showCloseButton={false}>
              <div className="flex h-16 items-center justify-between border-b px-4">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <Logo />
                <button className={buttonVariants({ variant: "ghost", size: "icon" })} onClick={() => setOpen(false)} aria-label="Close menu">
                  <X className="size-5" />
                </button>
              </div>
              <nav aria-label="Mobile" className="flex flex-col gap-1 p-4">
                {NAV_LINKS.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive(pathname, l.href) ? "page" : undefined}
                    className="rounded-xl px-3 py-3 text-xl font-semibold tracking-tight aria-[current=page]:bg-muted"
                  >
                    {l.label}
                  </Link>
                ))}
              </nav>
              {!user && (
                <div className="mt-auto grid gap-2 p-4">
                  <Link href="/register" onClick={() => setOpen(false)} className={buttonVariants({ size: "lg" })}>Register</Link>
                  <Link href="/login" onClick={() => setOpen(false)} className={buttonVariants({ variant: "outline", size: "lg" })}>Log in</Link>
                </div>
              )}
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
