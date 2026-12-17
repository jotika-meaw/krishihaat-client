import { Skeleton } from "@/components/ui/skeleton"

const container = "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10"

export default function BatchesLoading() {
  return (
    <main className="pb-24" aria-label="Loading harvest batches">
      <div className={`${container} pt-10 lg:pt-14`}>
        <Skeleton className="h-11 w-72 max-w-full sm:h-[52px]" />
        <Skeleton className="mt-4 h-4 w-full max-w-[480px]" />
        <Skeleton className="mt-2 h-4 w-2/3 max-w-[380px]" />
      </div>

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

      <div className={`${container} mt-8`}>
        <Skeleton className="mb-5 h-4 w-56" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="overflow-hidden rounded-[20px] border bg-card">
              <Skeleton className="m-2 mb-0 aspect-[4/3] rounded-[14px]" />
              <div className="grid gap-3 px-5 pt-4 pb-5">
                <Skeleton className="h-3.5 w-1/2" />
                <Skeleton className="h-5 w-11/12" />
                <Skeleton className="h-3.5 w-2/3" />
                <Skeleton className="h-1.5 w-full rounded-full" />
                <div className="mt-2 flex items-center justify-between border-t pt-3.5">
                  <Skeleton className="h-6 w-20" />
                  <Skeleton className="h-8 w-24 rounded-lg" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
