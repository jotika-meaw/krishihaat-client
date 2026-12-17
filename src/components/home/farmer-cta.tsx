"use client"

import Image from "next/image"
import Link from "next/link"
import NumberFlow from "@number-flow/react"
import { ArrowRight, Check, Leaf } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { initials, tk } from "@/lib/format"
import type { Batch } from "@/types"
import { cn } from "cn"

const TICKS = [
  "Verified by our team within a day",
  "Your price per kg, your harvest date",
  "Every buyer and payment in one dashboard",
]

export function FarmerCta({ batch }: { batch?: Batch | null }) {
  const soldKg = batch ? Math.max(batch.totalKg - batch.availableKg, 0) : 0
  const pct = batch && batch.totalKg > 0 ? Math.round((soldKg / batch.totalKg) * 100) : 62
  const amount = batch ? soldKg * batch.pricePerKg : 148800

  return (
    <div className="relative grid gap-3 overflow-hidden rounded-[28px] bg-stone-950 p-3 text-stone-50 lg:grid-cols-[1.05fr_1fr]">
      <div
        aria-hidden
        className="absolute inset-0 [mask-image:radial-gradient(ellipse_55%_75%_at_15%_20%,black,transparent_70%)]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-[45%] -left-[15%] h-[110%] w-[65%]"
        style={{ background: "radial-gradient(closest-side, color-mix(in oklch, var(--ring) 22%, transparent), transparent)" }}
      />

      <div className="relative z-[1] flex flex-col gap-4.5 px-5 pt-10 pb-8 sm:px-10 lg:px-11 lg:pt-13">
        <span className="inline-flex h-7 w-max items-center gap-1.5 rounded-full bg-white/8 px-3 text-xs font-medium text-green-300 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12)]">
          <Leaf className="size-3.5" aria-hidden /> For farmer groups
        </span>
        <h2 className="max-w-[14ch] text-3xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-4xl">
          Sell your harvest before it’s picked
        </h2>
        <p className="max-w-[46ch] text-base leading-relaxed text-white/70">
          List a batch, set your own price per kg, and get paid weeks before harvest. No faria, bepari or aratdar in
          between.
        </p>
        <ul className="mt-1 grid gap-2.5">
          {TICKS.map((t) => (
            <li key={t} className="flex items-center gap-2.5 text-sm text-white/85">
              <span className="grid size-5 shrink-0 place-items-center rounded-full bg-green-500/20 text-green-300">
                <Check className="size-3" strokeWidth={3} aria-hidden />
              </span>
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-2.5 flex flex-wrap gap-2.5">
          <Link href="/register?role=operator" className={buttonVariants({ size: "lg", className: "bg-white text-stone-950 hover:bg-stone-200" })}>
            Register your farmer group <ArrowRight className="size-4" aria-hidden />
          </Link>
          <Link
            href="/about"
            className={buttonVariants({ variant: "outline", size: "lg", className: "border-white/25 bg-transparent text-white hover:bg-white/10 hover:text-white" })}
          >
            How it works
          </Link>
        </div>

        <dl className="mt-auto grid grid-cols-3 pt-9">
          <div className="border-t border-white/15 pt-4">
            <dt className="text-xs text-white/55">Middlemen</dt>
            <dd className="mt-1.5 text-[28px] leading-none font-semibold tracking-tight tabular-nums sm:text-4xl">
              <NumberFlow value={0} locales="en-IN" />
            </dd>
          </div>
          <div className="border-t border-l border-white/15 pt-4 pl-4 sm:pl-5">
            <dt className="text-xs text-white/55">Paid before picking</dt>
            <dd className="mt-1.5 text-[28px] leading-none font-semibold tracking-tight tabular-nums sm:text-4xl">
              <NumberFlow value={100} locales="en-IN" />%
            </dd>
          </div>
          <div className="border-t border-l border-white/15 pt-4 pl-4 sm:pl-5">
            <dt className="text-xs text-white/55">Districts served</dt>
            <dd className="mt-1.5 text-[28px] leading-none font-semibold tracking-tight tabular-nums sm:text-4xl">
              <NumberFlow value={64} locales="en-IN" />
            </dd>
          </div>
        </dl>
      </div>

      <div className="relative z-[1] min-h-[300px] overflow-hidden rounded-[20px] bg-stone-900 sm:min-h-[360px] lg:min-h-[560px]">
        <Image
          src="/images/a-farmer-walking-with-his-cattle-on.jpg"
          alt="A farmer walking his cattle home between paddy fields"
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
        <div
          className={cn(
            "absolute right-3 bottom-3 left-3 grid grid-cols-[auto_1fr_auto] items-center gap-3 rounded-[14px] bg-white/96 p-3 pr-4 text-stone-950 shadow-[var(--shadow-float)] sm:right-4 sm:bottom-4 sm:left-4",
          )}
        >
          <span className="grid size-9 place-items-center rounded-full bg-brand-tint text-xs font-bold text-primary">
            {initials(batch?.farmName ?? "Barind Mango Growers")}
          </span>
          <div className="min-w-0">
            <b className="block truncate text-sm font-semibold tracking-tight">
              {batch?.farmName ?? "Barind Mango Growers"}
            </b>
            <span className="block truncate text-xs text-muted-foreground">
              {batch ? `${batch.cropName} batch · ${pct}% pre-sold` : `Himsagar batch · ${pct}% pre-sold`}
            </span>
          </div>
          <span className="text-lg font-semibold tracking-tight text-primary tabular-nums">{tk(amount)}</span>
        </div>
      </div>
    </div>
  )
}
