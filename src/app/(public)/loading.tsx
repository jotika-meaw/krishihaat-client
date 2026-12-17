import { Skeleton } from "@/components/ui/skeleton"

export default function Loading() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 pt-12 pb-24 sm:px-6 sm:pt-16 lg:px-10" aria-busy="true">
      <span className="sr-only">Loading…</span>
      <div className="grid gap-3">
        <Skeleton className="h-10 w-64 max-w-full sm:h-12" />
        <Skeleton className="h-4 w-[70%] max-w-md" />
        <Skeleton className="h-4 w-1/2 max-w-sm" />
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {[0, 1, 2].map((i) => (
          <div key={i} className="overflow-hidden rounded-[20px] border bg-card">
            <Skeleton className="m-2 mb-0 aspect-[4/3] rounded-[14px]" />
            <div className="grid gap-3 p-4 sm:px-5 sm:py-4">
              <Skeleton className="h-3.5 w-1/2" />
              <Skeleton className="h-6 w-[90%]" />
              <Skeleton className="h-3.5 w-3/5" />
              <Skeleton className="h-1.5 w-full rounded-full" />
              <div className="mt-1 flex items-center justify-between border-t pt-3.5">
                <Skeleton className="h-7 w-20" />
                <Skeleton className="h-8 w-28 rounded-lg" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
