import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { publicGet } from "@/lib/api"
import type { Batch, Crop } from "@/types"
import { BatchGrid } from "@/components/batches/batch-card"
import { buttonVariants } from "@/components/ui/button"
import { EmptyState } from "@/components/shared/empty-state"
import { Hero } from "@/components/home/hero"
import { CropMarquee } from "@/components/home/crop-marquee"
import { HowItWorks } from "@/components/home/how-it-works"
import { HarvestCalendar } from "@/components/home/harvest-calendar"
import { FarmerCta } from "@/components/home/farmer-cta"

export default async function HomePage() {
  const [batchesRes, latestRes, cropsRes] = await Promise.all([
    publicGet<Batch[]>("/batches", { limit: 1 }),
    publicGet<Batch[]>("/batches/latest"),
    publicGet<Crop[]>("/crops", { active: true }),
  ])

  const latest = latestRes?.data ?? []
  const crops = cropsRes?.data ?? []
  const total = batchesRes?.meta?.total ?? (latest.length > 0 ? latest.length : null)

  return (
    <>
      <Hero totalBatches={total} batches={latest.slice(0, 3)} />

      <CropMarquee crops={crops} />

      <section className="mx-auto w-full max-w-7xl px-4 pt-20 sm:px-6 sm:pt-28 lg:px-10" aria-labelledby="open-harvests">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
          <div>
            <h2 id="open-harvests" className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Open for pre-order
            </h2>
            <p className="mt-2.5 max-w-[52ch] text-muted-foreground">
              The six newest batches still taking orders. Prices are per kg, set by the farmer group.
            </p>
          </div>
          <Link href="/batches" className={buttonVariants({ variant: "outline" })}>
            View all{total ? ` ${total}` : ""} <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>

        {latest.length > 0 ? (
          <BatchGrid batches={latest} />
        ) : (
          <div className="rounded-[20px] border bg-card">
            <EmptyState
              title="No open harvests yet"
              description="New batches appear here as soon as verified farmer groups post them. Mango, rice and honey seasons fill fast — check back soon."
              action={
                <Link href="/register?role=operator" className={buttonVariants({ variant: "outline" })}>
                  Sell your harvest
                </Link>
              }
            />
          </div>
        )}
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 pt-20 sm:px-6 sm:pt-32 lg:px-10" aria-labelledby="how-it-works">
        <div className="mb-9 text-center">
          <h2 id="how-it-works" className="text-3xl font-semibold tracking-tight sm:text-4xl">
            From the field to your door
          </h2>
          <p className="mx-auto mt-2.5 max-w-[52ch] text-muted-foreground">
            Four steps, and the farmer is paid before anyone picks.
          </p>
        </div>
        <HowItWorks />
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 pt-20 sm:px-6 sm:pt-32 lg:px-10" aria-labelledby="ripe-months">
        <div className="mb-9">
          <h2 id="ripe-months" className="text-3xl font-semibold tracking-tight sm:text-4xl">
            What’s ripe, month by month
          </h2>
          <p className="mt-2.5 max-w-[52ch] text-muted-foreground">
            Bangladesh harvests to its own calendar. Pick a month.
          </p>
        </div>
        <HarvestCalendar />
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 pt-20 pb-24 sm:px-6 sm:pt-32 lg:px-10" aria-label="For farmer groups">
        <FarmerCta batch={latest[0] ?? null} />
      </section>
    </>
  )
}
