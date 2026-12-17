import { Skeleton } from "@/components/ui/skeleton"

/** Skeleton for /batches/[id] while the batch loads on the server; mirrors the page's two-column layout. */
export default function BatchDetailLoading() {
  return (
    <main className="pb-24" aria-label="Loading harvest batch" aria-busy="true">
      <div className="mx-auto grid w-full max-w-7xl items-start gap-8 px-4 pt-6 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:gap-12 lg:px-10 lg:pt-8">
        <div className="grid gap-3">
          <Skeleton className="aspect-[4/3] rounded-[20px] sm:aspect-[4/3.4]" />
          <div className="hidden grid-cols-3 gap-3 sm:grid">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="aspect-[4/3] rounded-xl" />
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div>
            <Skeleton className="h-4 w-56" />
            <Skeleton className="mt-4 h-8 w-11/12 sm:h-10" />
            <Skeleton className="mt-2 h-8 w-2/3 sm:h-10" />
            <div className="mt-3 flex items-center gap-2">
              <Skeleton className="h-6 w-16 rounded-full" />
              <Skeleton className="h-4 w-40" />
            </div>
          </div>

          <div className="grid gap-4 rounded-xl border bg-surface p-5">
            <Skeleton className="h-10 w-32" />
            <Skeleton className="h-2 w-full rounded-full" />
            <div className="flex justify-between">
              <Skeleton className="h-4 w-36" />
              <Skeleton className="h-4 w-20" />
            </div>
          </div>

          <ul className="divide-y overflow-hidden rounded-xl border">
            {Array.from({ length: 5 }).map((_, i) => (
              <li key={i} className="flex items-center justify-between gap-4 px-4 py-3">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-4 w-24" />
              </li>
            ))}
          </ul>

          <Skeleton className="h-14 w-full rounded-[10px]" />

          <div className="grid gap-2">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        </div>
      </div>
    </main>
  )
}
