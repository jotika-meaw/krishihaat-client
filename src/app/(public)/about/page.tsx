import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check, ChevronDown } from "lucide-react"
import type { Metadata } from "next"
import { buttonVariants } from "@/components/ui/button"
import { GATEWAY_NAME, PAY_METHODS_LONG } from "@/lib/payment-gateway"

export const metadata: Metadata = {
  title: "About KrishiHaat",
  description:
    `KrishiHaat lets verified farmer groups across Bangladesh sell an upcoming harvest directly — buyers pre-order by the kilo and pay upfront through ${GATEWAY_NAME}.`,
}

const BUYER_TICKS = [
  "Browse open batches and see exactly how many kilos are left.",
  "Pre-order whole kilos, from the batch’s minimum.",
  `Pay with ${PAY_METHODS_LONG} through ${GATEWAY_NAME}.`,
  "Follow your order from confirmed to dispatched to delivered.",
]

const FARMER_TICKS = [
  "Register as a farmer group; an admin verifies you.",
  "Post a batch: crop, district, harvest date, kilos and your price.",
  "See every buyer, their address and what they paid.",
  "Storm or flood? Cancel the batch and every buyer is refunded.",
]

const FAQS = [
  {
    q: "When am I charged?",
    a: `When you place the pre-order. Your kilos are only held once ${GATEWAY_NAME} confirms the payment — ${PAY_METHODS_LONG}, all in one place.`,
  },
  {
    q: "What if the harvest fails?",
    a: "The farmer group cancels the batch and every paid order is marked refund pending. You do not pay for a crop that never left the field.",
  },
  {
    q: "What if two people buy the last kilos at once?",
    a: "Only one payment can take them. The other buyer sees a clear message and is refunded in full.",
  },
  {
    q: "Who checks the farmer groups?",
    a: "Our admin team verifies each group before it can post a batch, usually within a day. Look for the verified shield on every batch card.",
  },
]

function StepChip({ label, highlight }: { label: string; highlight?: boolean }) {
  return (
    <span
      className={
        highlight
          ? "inline-flex h-9 items-center rounded-full bg-primary px-3.5 text-sm font-medium text-primary-foreground"
          : "inline-flex h-9 items-center rounded-full border bg-background px-3.5 text-sm font-medium shadow-xs"
      }
    >
      {label}
    </span>
  )
}

export default function AboutPage() {
  return (
    <>
      <section className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 pt-14 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-10 lg:pt-20">
        <div className="flex flex-col gap-5">
          <h1 className="max-w-[13ch] text-4xl leading-[1.05] font-semibold tracking-[-0.04em] text-balance sm:text-5xl lg:text-[52px]">
            A shorter road from field to kitchen
          </h1>
          <p className="max-w-[50ch] text-lg leading-relaxed text-foreground/75">
            Mangoes, lychees, aromatic rice, honey and river fish pass through three or four traders before they reach a
            city buyer. Each one takes a margin, and nobody can tell you which farm the food came from.
          </p>
          <p className="max-w-[50ch] leading-relaxed text-foreground/75">
            KrishiHaat lets a farmer group sell an upcoming harvest directly. Buyers book kilos before picking and pay
            upfront, so the farmer knows the demand and is paid before harvest. The buyer gets food that is fresh,
            fairly priced and traceable to a district and a farm.
          </p>
          <div className="mt-2 flex flex-wrap gap-2.5">
            <Link href="/batches" className={buttonVariants({ size: "lg" })}>
              Browse harvests <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link href="/register?role=operator" className={buttonVariants({ variant: "outline", size: "lg" })}>
              Sell your harvest
            </Link>
          </div>
        </div>
        <div className="relative h-[320px] overflow-hidden rounded-[24px] bg-muted sm:h-[420px] lg:h-[560px]">
          <Image
            src="/images/kanaighat-vegetable-market.jpg"
            alt="A busy vegetable market in Kanaighat, Sylhet"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 pt-20 sm:px-6 sm:pt-28 lg:px-10" aria-labelledby="chain-heading">
        <h2 id="chain-heading" className="mb-9 text-3xl font-semibold tracking-tight sm:text-4xl">
          Who sits between you and the farm
        </h2>
        <div className="grid gap-3">
          <div className="grid items-center gap-3 rounded-[20px] border bg-background p-5 sm:p-6 lg:grid-cols-[150px_1fr_auto] lg:gap-6">
            <b className="text-sm font-semibold tracking-tight">The usual road</b>
            <div className="flex flex-wrap items-center gap-2">
              {["Farmer", "Faria", "Bepari", "Aratdar", "Retailer", "You"].map((s, i, arr) => (
                <span key={s} className="contents">
                  <StepChip label={s} />
                  {i < arr.length - 1 && (
                    <ArrowRight className="size-4 shrink-0 text-muted-foreground" aria-hidden />
                  )}
                </span>
              ))}
            </div>
            <p className="text-[13px] text-muted-foreground lg:text-right">
              Traders in between
              <b className="block text-[28px] leading-tight font-semibold tracking-tight text-foreground">3 to 4</b>
            </p>
          </div>

          <div className="grid items-center gap-3 rounded-[20px] border border-primary/25 bg-brand-tint p-5 sm:p-6 lg:grid-cols-[150px_1fr_auto] lg:gap-6">
            <b className="text-sm font-semibold tracking-tight">On KrishiHaat</b>
            <div className="flex flex-wrap items-center gap-2">
              <StepChip label="Farmer group" />
              <ArrowRight className="size-4 shrink-0 text-muted-foreground" aria-hidden />
              <StepChip label="KrishiHaat" highlight />
              <ArrowRight className="size-4 shrink-0 text-muted-foreground" aria-hidden />
              <StepChip label="You" />
            </div>
            <p className="text-[13px] text-muted-foreground lg:text-right">
              Traders in between
              <b className="block text-[28px] leading-tight font-semibold tracking-tight text-foreground">None</b>
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-4 px-4 pt-20 sm:px-6 sm:pt-28 lg:grid-cols-2 lg:px-10" aria-label="For buyers and farmer groups">
        <div className="grid content-start gap-4 rounded-[20px] border bg-background p-7 sm:p-8">
          <h2 className="text-xl font-semibold tracking-tight">For buyers</h2>
          <ul className="grid">
            {BUYER_TICKS.map((t) => (
              <li key={t} className="flex items-start gap-3 py-1.75 text-foreground/80">
                <Check className="mt-0.5 size-4.5 shrink-0 text-primary" strokeWidth={2.5} aria-hidden />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="grid content-start gap-4 rounded-[20px] border bg-background p-7 sm:p-8">
          <h2 className="text-xl font-semibold tracking-tight">For farmer groups</h2>
          <ul className="grid">
            {FARMER_TICKS.map((t) => (
              <li key={t} className="flex items-start gap-3 py-1.75 text-foreground/80">
                <Check className="mt-0.5 size-4.5 shrink-0 text-primary" strokeWidth={2.5} aria-hidden />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-8 px-4 pt-20 pb-24 sm:px-6 sm:pt-28 lg:grid-cols-[4fr_7fr] lg:gap-12 lg:px-10" aria-labelledby="faq-heading">
        <div>
          <h2 id="faq-heading" className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Questions people ask
          </h2>
          <p className="mt-3 max-w-[38ch] text-muted-foreground">
            Still curious? Write to us — a person in Bangladesh answers, usually the same day.
          </p>
        </div>
        <div className="border-t">
          {FAQS.map((f) => (
            <details key={f.q} className="group border-b">
              <summary className="flex cursor-pointer items-center justify-between gap-4 py-4.5 font-semibold tracking-tight marker:hidden [&::-webkit-details-marker]:hidden">
                {f.q}
                <ChevronDown
                  className="size-4.5 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
                  aria-hidden
                />
              </summary>
              <p className="max-w-[62ch] pb-4.5 leading-relaxed text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  )
}
