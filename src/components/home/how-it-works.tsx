import Image from "next/image"
import { Lock, Scale, Search, Truck } from "lucide-react"
import { GATEWAY_NAME, PAY_METHODS_LONG } from "@/lib/payment-gateway"

const STEPS = [
  {
    icon: Search,
    title: "Choose a harvest",
    text: "Browse open batches by crop, district and harvest date.",
    chip: "Picking in 18 days",
  },
  {
    icon: Scale,
    title: "Pre-order in kilos",
    text: "Book whole kilos from the batch minimum. See stock update live.",
    chip: "12 kg × ৳120/kg",
  },
  {
    icon: Lock,
    title: "Pay securely",
    text: `${PAY_METHODS_LONG} through ${GATEWAY_NAME}. Kilos are held once it clears.`,
    chip: "Payment verified",
  },
  {
    icon: Truck,
    title: "Delivered after harvest",
    text: "Track it from confirmed to dispatched to your door.",
    chip: "2 to 4 days",
  },
]

export function HowItWorks() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-[250px_250px]">
      {STEPS.map((s, n) => {
        const Icon = s.icon
        const photo = n === 0
        const wide = n === 3
        return (
          <article
            key={s.title}
            className={[
              "relative flex min-h-[220px] flex-col gap-2 overflow-hidden rounded-[20px] border p-6 transition-colors",
              photo
                ? "border-foreground bg-foreground text-white lg:row-span-2"
                : wide
                  ? "border-primary/25 bg-brand-tint md:col-span-2 lg:col-span-2"
                  : "border bg-surface hover:border-input",
              photo ? "" : wide ? "dark:text-foreground" : "",
            ].join(" ")}
          >
            {photo && (
              <>
                <Image
                  src="/images/a-vibrant-pile-of-ripe-mangoes-in.jpg"
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover opacity-50"
                />
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              </>
            )}
            <span
              className={[
                "absolute top-5 right-5 z-10 inline-flex h-7 items-center rounded-full px-2.5 text-xs font-medium tabular-nums",
                photo
                  ? "bg-background/95 text-foreground shadow-xs"
                  : "border bg-background text-foreground/80",
              ].join(" ")}
            >
              {s.chip}
            </span>
            <span
              className={[
                "relative z-[1] grid size-10 place-items-center rounded-[10px] shadow-xs",
                photo ? "border border-white/25 bg-white/15 text-white" : "border bg-background text-primary",
              ].join(" ")}
            >
              <Icon className="size-5" aria-hidden />
            </span>
            <h3 className="relative z-[1] mt-auto text-lg font-semibold tracking-tight">{s.title}</h3>
            <p className={`relative z-[1] max-w-[36ch] text-sm leading-relaxed ${photo ? "text-white/85" : "text-muted-foreground"}`}>
              {s.text}
            </p>
          </article>
        )
      })}
    </div>
  )
}
