import { ArrowRight, Leaf } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"
import { formatDate, kg, tk } from "@/lib/format"

export interface Recommendation {
  id?: string
  title: string
  farmName?: string
  harvestDate?: string
  availableKg?: number
  pricePerKg?: number
  image?: string
  reason?: string
}

type Rec = Record<string, unknown>

const asRecord = (v: unknown): Rec | undefined =>
  v && typeof v === "object" && !Array.isArray(v) ? (v as Rec) : undefined
const asString = (v: unknown) => (typeof v === "string" && v ? v : undefined)
const asNumber = (v: unknown) =>
  typeof v === "number" && Number.isFinite(v)
    ? v
    : typeof v === "string" && v.trim() !== "" && !Number.isNaN(Number(v))
      ? Number(v)
      : undefined

/**
 * The assistant API returns batch summaries plus a reason. Normalise defensively:
 * the batch may be nested under `batch` or flattened onto the recommendation.
 */
export function normalizeRecommendation(raw: unknown): Recommendation {
  const rec = asRecord(raw) ?? {}
  const batch = asRecord(rec.batch) ?? rec
  return {
    id: asString(batch._id) ?? asString(batch.id) ?? asString(rec.batchId) ?? asString(rec._id) ?? asString(rec.id),
    title: asString(batch.title) ?? asString(batch.batchTitle) ?? asString(rec.title) ?? asString(rec.batchTitle) ?? "Harvest batch",
    farmName: asString(batch.farmName) ?? asString(batch.operatorName) ?? asString(rec.farmName) ?? asString(rec.operatorName),
    harvestDate: asString(batch.harvestDate) ?? asString(rec.harvestDate),
    availableKg: asNumber(batch.availableKg) ?? asNumber(batch.kgLeft) ?? asNumber(rec.availableKg) ?? asNumber(rec.kgLeft),
    pricePerKg: asNumber(batch.pricePerKg) ?? asNumber(batch.price) ?? asNumber(rec.pricePerKg) ?? asNumber(rec.price),
    image: asString(batch.image) ?? asString(rec.image),
    reason: asString(rec.reason) ?? asString(batch.reason),
  }
}

/** One recommended batch inside an assistant bubble (design `.rec`). */
export function RecommendationCard({ recommendation }: { recommendation: Recommendation }) {
  const { id, title, farmName, harvestDate, availableKg, pricePerKg, image, reason } = recommendation
  const meta = [
    farmName,
    harvestDate ? `harvest ${formatDate(harvestDate)}` : undefined,
    availableKg !== undefined ? `${kg(availableKg)} left` : undefined,
  ]
    .filter(Boolean)
    .join(" · ")

  return (
    <div className="overflow-hidden rounded-[14px] border bg-background shadow-xs">
      <div className="grid grid-cols-[64px_1fr_auto] items-center gap-3 p-2 pr-3 sm:grid-cols-[72px_1fr_auto] sm:gap-3.5">
        <span className="relative block h-14 w-16 overflow-hidden rounded-lg bg-brand-tint sm:w-[72px]">
          {image ? (
            <Image src={image} alt="" fill sizes="72px" className="object-cover" />
          ) : (
            <span className="grid size-full place-items-center text-primary">
              <Leaf className="size-5" aria-hidden />
            </span>
          )}
        </span>
        <span className="min-w-0">
          <strong className="block text-sm leading-snug font-semibold text-foreground">{title}</strong>
          {meta && <span className="mt-0.5 block text-xs text-muted-foreground">{meta}</span>}
        </span>
        <span className="flex flex-col items-end gap-1.5">
          {pricePerKg !== undefined && (
            <span className="text-sm font-semibold whitespace-nowrap text-foreground tabular-nums">{tk(pricePerKg)}</span>
          )}
          {id && (
            <Link href={`/batches/${id}`} className={buttonVariants({ variant: "outline", size: "sm" })} aria-label={`View ${title}`}>
              View <ArrowRight aria-hidden />
            </Link>
          )}
        </span>
      </div>
      {reason && (
        <p className="border-t bg-brand-tint/60 px-3.5 py-2 text-[13px] text-foreground/80">
          <span className="font-medium text-primary">Why this one: </span>
          {reason}
        </p>
      )}
    </div>
  )
}
