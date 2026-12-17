"use client"

import { CalendarDays, MapPin, ShieldCheck, ArrowRight } from "lucide-react"
import { motion } from "motion/react"
import Image from "next/image"
import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"
import { StatusBadge } from "@/components/shared/status-badge"
import { kg, shortDate, tk } from "@/lib/format"
import type { Batch } from "@/types"
import { cn } from "cn"

/** Equal-size harvest card used on Home and /batches. */
export function BatchCard({ batch, index = 0 }: { batch: Batch; index?: number }) {
  const soldOut = batch.availableKg <= 0
  const pct = Math.round(((batch.totalKg - batch.availableKg) / batch.totalKg) * 100)
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      className="group flex h-full flex-col overflow-hidden rounded-[20px] border bg-card transition-shadow hover:shadow-lg"
    >
      <div className="relative m-2 mb-0 aspect-[4/3] overflow-hidden rounded-[14px] bg-muted">
        <Image
          src={batch.image}
          alt={batch.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className={cn("object-cover transition-transform duration-500 group-hover:scale-105", soldOut && "grayscale")}
        />
        <div className="absolute inset-x-2.5 top-2.5 flex items-start justify-between gap-2">
          {soldOut ? (
            <StatusBadge status="soldout" />
          ) : (
            <span className="rounded-full bg-background/95 px-2.5 py-1 text-xs font-medium shadow-xs">{batch.category}</span>
          )}
          <span className="inline-flex items-center gap-1 rounded-full bg-background/95 px-2.5 py-1 text-xs font-medium shadow-xs">
            <CalendarDays className="size-3.5" /> Harvest {shortDate(batch.harvestDate)}
          </span>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4 pt-4 sm:px-5">
        <p className="flex items-center gap-1.5 text-[13px] text-muted-foreground">
          {batch.cropName} <span aria-hidden>·</span> <MapPin className="size-3.5" /> {batch.district}
        </p>
        <h3 className="line-clamp-2 min-h-[2.6em] text-[17px] leading-snug font-semibold tracking-tight">{batch.title}</h3>
        <p className="-mt-1 flex items-center gap-1.5 text-[13px] text-foreground/80">
          <ShieldCheck className="size-3.5 text-primary" /> {batch.farmName}
        </p>
        <div className="space-y-1.5">
          <div className="h-1.5 overflow-hidden rounded-full bg-muted">
            <div className="h-full rounded-full bg-primary" style={{ width: `${pct}%` }} />
          </div>
          <div className="flex justify-between text-xs text-foreground/80 tabular-nums">
            <span>{soldOut ? "All kilos booked" : <><b className="font-semibold text-foreground">{kg(batch.availableKg)}</b> available</>}</span>
            <span className="text-muted-foreground">of {kg(batch.totalKg)}</span>
          </div>
        </div>
        <div className="mt-auto flex items-center justify-between gap-3 border-t pt-3.5">
          <p className="text-xl font-semibold tracking-tighter tabular-nums">
            {tk(batch.pricePerKg)}<small className="ml-0.5 text-[13px] font-normal tracking-normal text-muted-foreground">/kg</small>
          </p>
          <Link href={`/batches/${batch._id}`} className={buttonVariants({ variant: "outline", size: "sm" })}>
            View details <ArrowRight />
          </Link>
        </div>
      </div>
    </motion.article>
  )
}

export function BatchGrid({ batches }: { batches: Batch[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
      {batches.map((b, i) => (
        <BatchCard key={b._id} batch={b} index={i} />
      ))}
    </div>
  )
}
