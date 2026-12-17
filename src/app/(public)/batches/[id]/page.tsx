import { ArrowRight, CalendarDays, ChevronRight, Clock, MapPin, Scale, ShieldCheck, Truck } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { BatchGallery } from "@/components/batches/batch-gallery"
import { BatchGrid } from "@/components/batches/batch-card"
import { PreorderPanel } from "@/components/batches/preorder-panel"
import { buttonVariants } from "@/components/ui/button"
import { StatusBadge } from "@/components/shared/status-badge"
import { ApiError, api, publicGet } from "@/lib/api"
import { daysUntil, formatDate, initials, kg, tk } from "@/lib/format"
import type { Batch } from "@/types"
import { cn } from "cn"

async function loadBatch(id: string): Promise<Batch> {
  try {
    const { data } = await api<Batch>(`/batches/${id}`, { next: { revalidate: 60 } })
    return data
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) notFound()
    // Any other load failure (API unreachable, bad id) reads as a missing batch here.
    notFound()
  }
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const result = await publicGet<Batch>(`/batches/${id}`)
  if (!result?.data) return { title: "Harvest batch" }
  const b = result.data
  return {
    title: `${b.title}`,
    description: `Pre-order ${b.cropName} from ${b.farmName} in ${b.district} — ${tk(b.pricePerKg)}/kg, harvest ${formatDate(b.harvestDate)}.`,
  }
}

export default async function BatchDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const batch = await loadBatch(id)

  const latest = await publicGet<Batch[]>("/batches/latest")
  const related = (latest?.data ?? []).filter((b) => b._id !== batch._id).slice(0, 3)

  const soldOut = batch.availableKg <= 0
  const bookedPct = batch.totalKg > 0 ? Math.round(((batch.totalKg - batch.availableKg) / batch.totalKg) * 100) : 0
  const days = daysUntil(batch.harvestDate)
  const harvestNote = days > 0 ? `in ${days} day${days === 1 ? "" : "s"}` : days === 0 ? "today" : `${Math.abs(days)} day${Math.abs(days) === 1 ? "" : "s"} ago`

  const facts = [
    { icon: CalendarDays, label: "Harvest date", value: `${formatDate(batch.harvestDate)} · ${harvestNote}` },
    { icon: Clock, label: "Orders close", value: formatDate(batch.harvestDate) },
    { icon: MapPin, label: "District", value: batch.district },
    { icon: Scale, label: "Minimum order", value: kg(batch.minOrderKg) },
    { icon: Truck, label: "Delivery charge", value: `${tk(batch.deliveryCharge)} per order` },
  ]

  return (
    <main className="pb-24">
      <div className="mx-auto grid w-full max-w-7xl items-start gap-8 px-4 pt-6 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:gap-12 lg:px-10 lg:pt-8">
        <div className="lg:sticky lg:top-24">
          <BatchGallery batch={batch} />
        </div>

        <div className="flex flex-col gap-6">
          <div>
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-muted-foreground">
                <li>
                  <Link href="/batches" className="hover:text-foreground hover:underline hover:underline-offset-4">
                    Harvest batches
                  </Link>
                </li>
                <li aria-hidden>
                  <ChevronRight className="size-3.5" />
                </li>
                <li>
                  <Link
                    href={`/batches?category=${encodeURIComponent(batch.category)}`}
                    className="hover:text-foreground hover:underline hover:underline-offset-4"
                  >
                    {batch.category}
                  </Link>
                </li>
                <li aria-hidden>
                  <ChevronRight className="size-3.5" />
                </li>
                <li aria-current="page" className="font-medium text-foreground">
                  {batch.cropName}
                </li>
              </ol>
            </nav>

            <h1 className="mt-4 text-[28px] leading-[1.12] font-semibold tracking-[-0.04em] sm:text-4xl">{batch.title}</h1>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-foreground/80">
              {soldOut ? <StatusBadge status="soldout" /> : <StatusBadge status={batch.status} />}
              <span>
                {batch.cropName} · {batch.category}
              </span>
              <span aria-hidden className="text-muted-foreground">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck aria-hidden className="size-4 text-primary" />
                {batch.farmName}
              </span>
            </div>
          </div>

          <div className="grid gap-4 rounded-xl border bg-surface p-5">
            <p className="text-4xl leading-none font-semibold tracking-[-0.045em] tabular-nums">
              {tk(batch.pricePerKg)}
              <small className="ml-1 text-base font-normal tracking-normal text-muted-foreground">/kg</small>
            </p>
            <div className="grid gap-2">
              <div
                role="progressbar"
                aria-valuenow={bookedPct}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${bookedPct}% booked`}
                className="h-2 overflow-hidden rounded-full bg-muted"
              >
                <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${bookedPct}%` }} />
              </div>
              <div className="flex items-center justify-between text-[13.5px] tabular-nums">
                <span>
                  {soldOut ? (
                    <>
                      <b className="font-semibold">All {kg(batch.totalKg)}</b> booked
                    </>
                  ) : (
                    <>
                      <b className="font-semibold">{kg(Math.floor(batch.availableKg))}</b> left of {kg(batch.totalKg)}
                    </>
                  )}
                </span>
                <span className="text-muted-foreground">{bookedPct}% booked</span>
              </div>
            </div>
          </div>

          <ul className="divide-y overflow-hidden rounded-xl border tabular-nums">
            {facts.map((f) => (
              <li key={f.label} className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
                <span className="flex items-center gap-2.5 text-muted-foreground">
                  <f.icon aria-hidden className="size-4 shrink-0" />
                  {f.label}
                </span>
                <span className="text-right font-medium">{f.value}</span>
              </li>
            ))}
          </ul>

          <PreorderPanel batch={batch} />

          <section aria-labelledby="about-batch" className="grid gap-2">
            <h2 id="about-batch" className="text-[15px] font-semibold">
              About this batch
            </h2>
            <p className="leading-relaxed whitespace-pre-wrap text-foreground/80">{batch.description}</p>
          </section>

          <section aria-labelledby="farmer-group" className="grid gap-3.5 rounded-xl border p-[18px]">
            <h2 id="farmer-group" className="text-[15px] font-semibold">
              Farmer group
            </h2>
            <div className="flex items-center gap-3">
              <span
                aria-hidden
                className="grid size-14 shrink-0 place-items-center rounded-full bg-brand-tint text-lg font-semibold text-primary"
              >
                {initials(batch.farmName)}
              </span>
              <div className="min-w-0">
                <strong className="block truncate text-[15px] font-semibold">{batch.farmName}</strong>
                <span className="block text-sm text-muted-foreground">
                  {batch.operatorName} · {batch.district}
                </span>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <StatusBadge status="verified" label="Verified by KrishiHaat" />
            </div>
          </section>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="more-season" className={cn("mx-auto mt-20 w-full max-w-7xl px-4 sm:px-6 lg:mt-28 lg:px-10")}>
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <h2 id="more-season" className="text-[26px] font-semibold tracking-tight sm:text-[32px]">
              More from this season
            </h2>
            <Link href="/batches" className={buttonVariants({ variant: "outline", size: "sm" })}>
              All batches <ArrowRight />
            </Link>
          </div>
          <BatchGrid batches={related} />
        </section>
      )}
    </main>
  )
}
