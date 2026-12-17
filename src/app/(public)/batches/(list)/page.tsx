import { AlertTriangle } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"
import { Suspense } from "react"
import { BatchGrid } from "@/components/batches/batch-card"
import { BatchesToolbar } from "@/components/batches/batches-toolbar"
import { buttonVariants } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { EmptyState } from "@/components/shared/empty-state"
import { Pager } from "@/components/shared/pager"
import { SORTS } from "@/lib/constants"
import { publicGet } from "@/lib/api"
import type { Batch } from "@/types"

export const metadata: Metadata = {
  title: "Harvest batches",
  description: "Browse upcoming harvests from verified farmer groups across Bangladesh and pre-order by the kilo.",
}

const LIMIT = 9
const container = "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10"

type SearchParams = Promise<Record<string, string | string[] | undefined>>

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v)

export default async function BatchesPage({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams
  const search = first(sp.search) ?? ""
  const category = first(sp.category) ?? ""
  const district = first(sp.district) ?? ""
  const sort = first(sp.sort) ?? "harvest-asc"
  const page = Math.max(1, parseInt(first(sp.page) ?? "1", 10) || 1)

  const result = await publicGet<Batch[]>("/batches", {
    ...(search ? { search } : {}),
    ...(category ? { category } : {}),
    ...(district ? { district } : {}),
    sort,
    page,
    limit: LIMIT,
  })

  const failed = result === null
  const batches = result?.data ?? []
  const total = result?.meta?.total ?? 0
  const totalPages = result?.meta?.totalPages ?? 0
  const showingFrom = total === 0 ? 0 : (page - 1) * LIMIT + 1
  const showingTo = Math.min(page * LIMIT, total)
  const sortLabel = SORTS.find((s) => s.value === sort)?.label ?? "Harvest date: soonest"

  const hrefFor = (p: number) => {
    const params = new URLSearchParams()
    if (search) params.set("search", search)
    if (category) params.set("category", category)
    if (district) params.set("district", district)
    if (sort !== "harvest-asc") params.set("sort", sort)
    params.set("page", String(p))
    return `/batches?${params.toString()}`
  }

  return (
    <main className="pb-24">
      <div className={`${container} pt-10 lg:pt-14`}>
        <h1 className="text-[34px] leading-[1.05] font-semibold tracking-[-0.045em] sm:text-5xl">Harvest batches</h1>
        <p className="mt-3 max-w-[60ch] text-muted-foreground">
          Every batch is one upcoming harvest from one verified farmer group. Order in whole kilos before the harvest date.
        </p>
      </div>

      <Suspense
        fallback={
          <div className={`${container} mt-7`}>
            <div className="grid grid-cols-[1fr_auto] items-center gap-2 md:grid-cols-[2.2fr_1fr_1fr_1.2fr_auto]">
              <Skeleton className="h-11 w-full" />
              <Skeleton className="h-11 w-28 md:hidden" />
              <Skeleton className="hidden h-11 w-full md:block" />
              <Skeleton className="hidden h-11 w-full md:block" />
              <Skeleton className="hidden h-11 w-full md:block" />
              <Skeleton className="hidden h-11 w-20 md:block" />
            </div>
          </div>
        }
      >
        <BatchesToolbar />
      </Suspense>

      <div className={`${container} mt-5`}>
        {failed ? (
          <div className="rounded-[20px] border bg-card">
            <EmptyState
              title="Couldn't load harvest batches"
              description="The farm gate is unreachable right now. Please try again in a moment — your search and filters are kept in the address bar."
              action={
                <Link href="/batches" className={buttonVariants()}>
                  <AlertTriangle /> Try again
                </Link>
              }
            />
          </div>
        ) : batches.length === 0 ? (
          <div className="rounded-[20px] border bg-card">
            <EmptyState
              title={search ? `No harvest matches “${search}”` : "No harvest matches your filters"}
              description="Try another crop name, or clear the filters to see all open batches."
              action={
                <Link href="/batches" className={buttonVariants()}>
                  Clear search and filters
                </Link>
              }
            />
          </div>
        ) : (
          <>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
              <p className="tabular-nums">
                <b className="font-semibold text-foreground">{total}</b> open batches · showing {showingFrom}–{showingTo}
              </p>
              <span className="inline-flex h-7 items-center rounded-full bg-muted px-2.5 text-xs font-medium text-foreground/80">
                Sorted by {sortLabel.charAt(0).toLowerCase() + sortLabel.slice(1)}
              </span>
            </div>

            <BatchGrid batches={batches} />

            {totalPages > 1 && (
              <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
                <span className="text-sm text-muted-foreground tabular-nums">
                  Page {page} of {totalPages}
                </span>
                <Pager page={page} totalPages={totalPages} hrefFor={hrefFor} />
              </div>
            )}
          </>
        )}
      </div>
    </main>
  )
}
