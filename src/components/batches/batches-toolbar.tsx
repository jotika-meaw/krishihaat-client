"use client"

import { ChevronDown, Search, SlidersHorizontal } from "lucide-react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useCallback, useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle } from "@/components/ui/drawer"
import { CATEGORIES, DISTRICTS, SORTS } from "@/lib/constants"
import { cn } from "cn"

const SELECT_CLASS =
  "h-11 w-full appearance-none rounded-lg border border-input bg-background px-3 pr-9 text-sm shadow-xs outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30"

function FilterSelect({
  id,
  label,
  value,
  onChange,
  children,
}: {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  children: React.ReactNode
}) {
  return (
    <div className="relative">
      <label className="sr-only" htmlFor={id}>
        {label}
      </label>
      <select id={id} aria-label={label} className={SELECT_CLASS} value={value} onChange={(e) => onChange(e.target.value)}>
        {children}
      </select>
      <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground" />
    </div>
  )
}

/**
 * Search + filters for /batches. All state lives in the URL search params
 * (debounced search, page reset to 1 on any change) so results survive a reload.
 * On phones the selects move into a Vaul bottom sheet.
 */
export function BatchesToolbar() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const urlSearch = searchParams.get("search") ?? ""
  const category = searchParams.get("category") ?? "all"
  const district = searchParams.get("district") ?? "all"
  const sort = searchParams.get("sort") ?? "harvest-asc"

  const [term, setTerm] = useState(urlSearch)
  const [prevUrlSearch, setPrevUrlSearch] = useState(urlSearch)
  const [drawerOpen, setDrawerOpen] = useState(false)

  // Keep the input in sync when the URL changes elsewhere (e.g. Clear links).
  if (urlSearch !== prevUrlSearch) {
    setPrevUrlSearch(urlSearch)
    setTerm(urlSearch)
  }

  const pushParams = useCallback(
    (mutate: (params: URLSearchParams) => void) => {
      const params = new URLSearchParams(searchParams.toString())
      params.delete("page")
      mutate(params)
      const qs = params.toString()
      router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false })
    },
    [pathname, router, searchParams],
  )

  // Debounced search (~400 ms).
  useEffect(() => {
    if (term === urlSearch) return
    const t = setTimeout(() => {
      pushParams((params) => {
        if (term.trim()) params.set("search", term.trim())
        else params.delete("search")
      })
    }, 400)
    return () => clearTimeout(t)
  }, [term, urlSearch, pushParams])

  const setFilter = (key: string, value: string, emptyValue: string) =>
    pushParams((params) => {
      if (value === emptyValue) params.delete(key)
      else params.set(key, value)
    })

  const clearAll = () => {
    setTerm("")
    router.push(pathname, { scroll: false })
    setDrawerOpen(false)
  }

  const activeCount =
    (category !== "all" ? 1 : 0) + (district !== "all" ? 1 : 0) + (sort !== "harvest-asc" ? 1 : 0) + (urlSearch ? 1 : 0)
  const hasFilters = activeCount > 0

  const searchField = (id: string) => (
    <div className="relative min-w-0">
      <Search aria-hidden className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
      <label className="sr-only" htmlFor={id}>
        Search by batch or crop
      </label>
      <Input
        id={id}
        type="search"
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        placeholder="Search by batch or crop, e.g. mango"
        className="h-11 rounded-lg pl-10"
        autoComplete="off"
      />
    </div>
  )

  const selects = (idPrefix: string) => (
    <>
      <FilterSelect id={`${idPrefix}-category`} label="Category" value={category} onChange={(v) => setFilter("category", v, "all")}>
        <option value="all">All categories</option>
        {CATEGORIES.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </FilterSelect>
      <FilterSelect id={`${idPrefix}-district`} label="District" value={district} onChange={(v) => setFilter("district", v, "all")}>
        <option value="all">All districts</option>
        {DISTRICTS.map((d) => (
          <option key={d} value={d}>
            {d}
          </option>
        ))}
      </FilterSelect>
      <FilterSelect id={`${idPrefix}-sort`} label="Sort" value={sort} onChange={(v) => setFilter("sort", v, "harvest-asc")}>
        {SORTS.map((s) => (
          <option key={s.value} value={s.value}>
            {s.label}
          </option>
        ))}
      </FilterSelect>
    </>
  )

  return (
    <div className="mx-auto mt-7 w-full max-w-7xl px-4 sm:px-6 lg:px-10">
      <div role="search" className="grid grid-cols-[1fr_auto] items-center gap-2 md:grid-cols-[2.2fr_1fr_1fr_1.2fr_auto]">
        {searchField("batch-search")}

        {/* Phone / tablet: filters open a bottom sheet. */}
        <Button type="button" variant="outline" size="lg" className={cn("md:hidden")} onClick={() => setDrawerOpen(true)}>
          <SlidersHorizontal />
          Filters
          {activeCount > 0 && (
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[11px] font-semibold text-primary-foreground">
              {activeCount}
            </span>
          )}
        </Button>

        {/* Desktop controls. */}
        <div className="hidden md:contents">{selects("desktop")}</div>
        <Button type="button" variant="ghost" size="lg" className="hidden md:inline-flex" onClick={clearAll} disabled={!hasFilters && !term}>
          Clear
        </Button>
      </div>

      <Drawer open={drawerOpen} onOpenChange={setDrawerOpen}>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Filters</DrawerTitle>
            <DrawerDescription>Narrow the harvests by category, district or harvest date.</DrawerDescription>
          </DrawerHeader>
          <div className="grid gap-4 overflow-y-auto px-4 pb-5">
            {searchField("batch-search-mobile")}
            {selects("mobile")}
            <div className="mt-1 grid grid-cols-2 gap-2">
              <Button type="button" variant="outline" size="lg" onClick={clearAll}>
                Clear all
              </Button>
              <Button type="button" size="lg" onClick={() => setDrawerOpen(false)}>
                Show results
              </Button>
            </div>
          </div>
        </DrawerContent>
      </Drawer>
    </div>
  )
}
