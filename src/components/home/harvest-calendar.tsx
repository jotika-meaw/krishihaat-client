"use client"

import { useMemo, useState } from "react"
import Image from "next/image"
import { cn } from "cn"

const MONTHS = [
  { en: "Jan", bn: "পৌষ" },
  { en: "Feb", bn: "মাঘ" },
  { en: "Mar", bn: "ফাল্গুন" },
  { en: "Apr", bn: "চৈত্র" },
  { en: "May", bn: "বৈশাখ" },
  { en: "Jun", bn: "জ্যৈষ্ঠ" },
  { en: "Jul", bn: "আষাঢ়" },
  { en: "Aug", bn: "শ্রাবণ" },
  { en: "Sep", bn: "ভাদ্র" },
  { en: "Oct", bn: "আশ্বিন" },
  { en: "Nov", bn: "কার্তিক" },
  { en: "Dec", bn: "অগ্রহায়ণ" },
]

type CalCrop = {
  name: string
  short: string
  img: string
  /** Inclusive range; values above 12 wrap into the next year (13 = Jan). */
  season: [number, number]
  peak: [number, number]
}

const CROPS: CalCrop[] = [
  { name: "Himsagar Mango", short: "Himsagar", img: "/images/rajshahi-mango-in-the-garden.jpg", season: [5, 7], peak: [6, 6] },
  { name: "Langra Mango", short: "Langra", img: "/images/a-vibrant-pile-of-ripe-mangoes-in.jpg", season: [6, 7], peak: [6, 7] },
  { name: "Bombai Lychee", short: "lychee", img: "/images/lychee-fruits-and-seed.jpg", season: [5, 6], peak: [5, 5] },
  { name: "Sundarbans Honey", short: "honey", img: "/images/honey-collection-in-sundarbans.jpg", season: [4, 6], peak: [5, 5] },
  { name: "Padma Hilsa", short: "hilsa", img: "/images/hilsa-fish-in-dhaka-9-cropped.jpg", season: [6, 10], peak: [8, 9] },
  { name: "Chinigura Rice", short: "Chinigura rice", img: "/images/mushqbudji-rice-grains-close-up.jpg", season: [11, 13], peak: [12, 12] },
  { name: "Katarivog Rice", short: "Katarivog rice", img: "/images/rice-harvesting-by-farmers-in-a-wetland.jpg", season: [11, 12], peak: [11, 11] },
  { name: "Khejur Gur", short: "khejur gur", img: "/images/date-palm-jaggery-jessore-bangladesh-dsc00369.jpg", season: [12, 14], peak: [1, 1] },
  { name: "Munshiganj Potato", short: "potato", img: "/images/potato-harvest-matlab.jpg", season: [1, 3], peak: [2, 2] },
]

/** Calendar months (1–12) covered by a possibly wrapping range. */
function monthsIn([start, end]: [number, number]) {
  const out: number[] = []
  for (let m = start; m <= end; m++) out.push(((m - 1) % 12) + 1)
  return out
}

function joinNames(names: string[]) {
  if (names.length <= 1) return names.join("")
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`
}

export function HarvestCalendar() {
  const [month, setMonth] = useState(6)

  const inSeason = useMemo(() => CROPS.filter((c) => monthsIn(c.season).includes(month)), [month])
  const sentence = inSeason.length
    ? `${MONTHS[month - 1].en}: ${joinNames(inSeason.map((c) => c.short))} ${inSeason.length === 1 ? "is" : "are"} in season.`
    : `${MONTHS[month - 1].en}: the fields are resting — winter rice and date-palm gur are on their way.`

  return (
    <div className="overflow-hidden rounded-[20px] border bg-background">
      <div className="overflow-x-auto">
        <div className="min-w-[640px]">
          <div className="grid grid-cols-[220px_repeat(12,1fr)] border-b bg-surface">
            <div className="flex items-center px-4.5 text-[13px] font-medium text-muted-foreground sm:px-5">Crop</div>
            {MONTHS.map((m, i) => {
              const active = month === i + 1
              return (
                <button
                  key={m.en}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setMonth(i + 1)}
                  className={cn(
                    "grid h-14 cursor-pointer place-content-center text-center leading-tight font-medium transition-colors",
                    active ? "bg-primary text-primary-foreground" : "text-foreground/70 hover:bg-muted",
                  )}
                >
                  <span className="text-[13.5px]">{m.en}</span>
                  <span className={cn("text-[11.5px] font-normal", active ? "text-primary-foreground/80" : "text-muted-foreground")}>
                    {m.bn}
                  </span>
                </button>
              )
            })}
          </div>

          <div>
            {CROPS.map((crop) => {
              const active = monthsIn(crop.season).includes(month)
              return (
                <div
                  key={crop.name}
                  className={cn(
                    "grid h-[52px] grid-cols-[220px_repeat(12,1fr)] items-center border-b transition-opacity last:border-b-0",
                    !active && "opacity-35",
                  )}
                >
                  <div className="flex items-center gap-2.5 px-4.5 text-sm font-medium sm:px-5">
                    <span className="relative size-7 shrink-0 overflow-hidden rounded-full bg-muted max-md:hidden">
                      <Image src={crop.img} alt="" fill sizes="28px" className="object-cover" />
                    </span>
                    <span className="truncate">{crop.name}</span>
                  </div>
                  {monthsIn(crop.season).map((mm) => (
                    <span key={`s-${mm}`} aria-hidden className="row-start-1 h-3.5 rounded-r-full bg-primary/25" style={{ gridColumn: mm + 1 }} />
                  ))}
                  {monthsIn(crop.peak).map((mm) => (
                    <span key={`p-${mm}`} aria-hidden className="row-start-1 h-3.5 rounded-r-full bg-primary" style={{ gridColumn: mm + 1 }} />
                  ))}
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t bg-surface px-4.5 py-4 sm:px-5">
        <div className="flex gap-5 text-[13px] text-muted-foreground">
          <span className="inline-flex items-center gap-2">
            <i aria-hidden className="inline-block h-2 w-4.5 rounded-full bg-primary/25" /> In season
          </span>
          <span className="inline-flex items-center gap-2">
            <i aria-hidden className="inline-block h-2 w-4.5 rounded-full bg-primary" /> Peak
          </span>
        </div>
        <p className="text-sm text-foreground/80" aria-live="polite">
          <b className="font-semibold text-foreground">{sentence.split(":")[0]}:</b>
          {sentence.slice(sentence.indexOf(":") + 1)}
        </p>
      </div>
    </div>
  )
}
