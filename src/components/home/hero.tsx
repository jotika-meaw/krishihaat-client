"use client"

import { useEffect, useState, useSyncExternalStore } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "motion/react"
import { ArrowRight, ChevronRight, ShieldCheck } from "lucide-react"
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text"
import { BorderBeam } from "@/components/ui/border-beam"
import { DotPattern } from "@/components/ui/dot-pattern"
import { buttonVariants } from "@/components/ui/button"
import { kg, shortDate } from "@/lib/format"
import type { Batch } from "@/types"
import { cn } from "cn"

const SLIDES = [
  {
    src: "/images/rice-harvesting-by-farmers-in-a-wetland.jpg",
    alt: "Farmers harvesting rice in a wet paddy field in Bangladesh",
    fallback: { kicker: "Now harvesting", title: "Katarivog paddy · Birganj", sub: "Pre-orders open now" },
  },
  {
    src: "/images/mango-orchard-beside-paddy-field.jpg",
    alt: "A mango orchard beside a green paddy field",
    fallback: { kicker: "Next up", title: "Himsagar mango · Rajshahi", sub: "Pre-orders open now" },
  },
  {
    src: "/images/honey-collection-in-sundarbans.jpg",
    alt: "Honey collectors working in the Sundarbans mangrove forest",
    fallback: { kicker: "Next up", title: "Khalisha honey · Koyra", sub: "Pre-orders open now" },
  },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
}
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
}

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)"

function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia(REDUCED_QUERY)
  mq.addEventListener("change", onChange)
  return () => mq.removeEventListener("change", onChange)
}

export function Hero({ totalBatches, batches }: { totalBatches: number | null; batches: Batch[] }) {
  const [index, setIndex] = useState(0)
  const reduced = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_QUERY).matches,
    () => false,
  )

  useEffect(() => {
    if (reduced) return
    const idled = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), 5600)
    return () => clearInterval(idled)
  }, [reduced])

  const batch = batches[index % Math.max(batches.length, 1)]
  const slide = SLIDES[index]
  const soldPct = batch && batch.totalKg > 0 ? Math.round(((batch.totalKg - batch.availableKg) / batch.totalKg) * 100) : 40
  const count = totalBatches ?? batches.length
  const pillText =
    count > 0 ? `Mango season is open · ${count} batches taking orders` : "Mango season is open · new batches taking orders"

  return (
    <section className="relative overflow-hidden px-4 pt-12 sm:px-6 sm:pt-20 lg:px-10">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[640px]">
        <DotPattern
          width={22}
          height={22}
          cr={1.2}
          className="text-foreground/15 [mask-image:radial-gradient(ellipse_60%_70%_at_50%_30%,black_30%,transparent_75%)]"
        />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative mx-auto grid max-w-3xl justify-items-center text-center"
      >
        <motion.div variants={item}>
          <Link
            href="/batches"
            className="inline-flex h-8 items-center gap-2 rounded-full border bg-background pr-3 pl-2.5 text-[13px] font-medium text-muted-foreground shadow-xs transition-colors hover:border-input"
          >
            <span className="size-[7px] shrink-0 rounded-full bg-primary shadow-[0_0_0_3px_var(--brand-tint)]" aria-hidden />
            <AnimatedShinyText>{pillText}</AnimatedShinyText>
            <ChevronRight className="size-3.5" aria-hidden />
          </Link>
        </motion.div>

        <motion.h1
          variants={item}
          className="mt-6 max-w-[13ch] text-[40px] leading-[1.02] font-semibold tracking-[-0.045em] text-balance sm:text-6xl lg:text-[64px]"
        >
          Book the harvest before it’s picked
        </motion.h1>

        <motion.p variants={item} className="mt-5 max-w-[54ch] text-base leading-relaxed text-foreground/70 sm:text-lg">
          Pre-order Rajshahi mango, Dinajpur rice or Sundarbans honey straight from verified farmer groups. Pay now; it
          reaches your door after harvest.
        </motion.p>

        <motion.div variants={item} className="mt-8 flex flex-wrap justify-center gap-2.5">
          <Link href="/batches" className={buttonVariants({ size: "lg" })}>
            Browse harvests <ArrowRight className="size-4" aria-hidden />
          </Link>
          <Link href="/register" className={buttonVariants({ variant: "outline", size: "lg" })}>
            Sell your harvest
          </Link>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto mt-12 max-w-7xl sm:mt-16"
      >
        <div className="relative h-[380px] overflow-hidden rounded-[24px] bg-muted shadow-[0_0_0_1px_var(--border)] sm:h-[460px] lg:h-[560px]">
          {SLIDES.map((s, i) => (
            <Image
              key={s.src}
              src={s.src}
              alt={s.alt}
              fill
              priority={i === 0}
              sizes="(max-width: 1280px) 100vw, 1280px"
              className={cn(
                "object-cover transition-all duration-[1400ms] ease-out",
                i === index ? "scale-100 opacity-100" : "scale-[1.03] opacity-0",
              )}
            />
          ))}

          <div className="absolute top-3 right-3 inline-flex h-8 items-center gap-1.5 rounded-full bg-background/95 px-3.5 text-xs font-medium text-foreground/70 shadow-sm sm:top-7 sm:right-7 sm:h-[38px] sm:text-[13.5px]">
            <ShieldCheck className="size-4 text-primary" aria-hidden />
            <span>
              <b className="font-semibold text-foreground">32 verified</b> farmer groups
            </span>
          </div>

          <div className="absolute right-3 bottom-3 left-3 sm:right-auto sm:bottom-7 sm:left-7 sm:w-[340px]">
            <div className="relative overflow-hidden rounded-2xl border bg-background p-4 shadow-[var(--shadow-float)] sm:p-4.5">
              <BorderBeam size={60} duration={5} colorFrom="var(--ring)" colorTo="var(--chart-2)" borderWidth={1.5} />
              <p aria-live="polite" className="grid gap-0.5 text-sm">
                <span className="text-xs font-semibold text-primary">
                  {batch ? (index === 0 ? "Now harvesting" : `Next harvest · ${shortDate(batch.harvestDate)}`) : slide.fallback.kicker}
                </span>
                <b className="text-[15px] font-semibold tracking-tight">
                  {batch ? `${batch.cropName} · ${batch.district}` : slide.fallback.title}
                </b>
                <span className="text-[13px] text-muted-foreground tabular-nums">
                  {batch ? `${kg(batch.availableKg)} of ${kg(batch.totalKg)} open` : slide.fallback.sub}
                </span>
              </p>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted" aria-hidden>
                <div
                  className="h-full rounded-full bg-primary transition-all duration-700"
                  style={{ width: `${soldPct}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
