import { ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"
import { PAYMENTS_BY } from "@/lib/payment-gateway"
import { Logo } from "./logo"

const X_LOGO = (
  <svg viewBox="0 0 24 24" aria-hidden className="size-4 fill-current">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
)
const icon = (d: string) => (
  <svg viewBox="0 0 24 24" aria-hidden className="size-4 fill-none stroke-current" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
)
const SOCIAL = [
  { label: "KrishiHaat on X", href: "https://x.com", el: X_LOGO },
  { label: "Facebook", href: "https://facebook.com", el: icon("M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z") },
  { label: "Instagram", href: "https://instagram.com", el: icon("M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm9 9.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37ZM17.5 6.5h.01") },
  { label: "YouTube", href: "https://youtube.com", el: icon("M2.5 17a24 24 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.6 49.6 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24 24 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.6 49.6 0 0 1-16.2 0A2 2 0 0 1 2.5 17ZM10 15l5-3-5-3z") },
]
const COLS = [
  { h: "Explore", links: [["Harvest batches", "/batches"], ["Harvest assistant", "/assistant"], ["How it works", "/about"], ["Sell your harvest", "/register"]] },
  { h: "Categories", links: [["Fruit", "/batches?category=Fruit"], ["Rice & Grain", "/batches?category=Rice+%26+Grain"], ["Fish", "/batches?category=Fish"], ["Honey & Dairy", "/batches?category=Honey+%26+Dairy"], ["Vegetable", "/batches?category=Vegetable"]] },
  { h: "Contact", links: [["hello@krishihaat.com.bd", "mailto:hello@krishihaat.com.bd"], ["+880 1711-000000", "tel:+8801711000000"], ["House 12, Road 5, Dhanmondi, Dhaka", "/about"]] },
]

/** Approved footer: darkened orchard photo, big line, logo, links, socials (new X logo). */
export function Footer() {
  return (
    <footer className="relative isolate mt-24 overflow-hidden bg-stone-950 text-white sm:mt-32">
      <Image src="/images/mango-orchard-beside-paddy-field.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover brightness-[0.42] saturate-110" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-stone-950/40 via-stone-950/15 to-stone-950/80" />
      <div className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 sm:pt-24 lg:px-10">
        <p className="text-[clamp(2.5rem,7vw,6.25rem)] leading-[0.98] font-semibold tracking-tighter">
          From the field
          <br />
          to your door.
        </p>
        <div className="mt-14 grid gap-12 lg:mt-16 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-4">
            <Logo className="[&_span]:text-white" />
            <p className="max-w-sm text-[14.5px] text-white/75">
              Pre-order the harvest straight from verified farmer groups across 64 districts. Paid before picking, delivered after.
            </p>
            <Link href="/batches" className={buttonVariants({ size: "lg", className: "bg-white text-stone-950 hover:bg-white/90" })}>
              Browse harvests <ArrowRight />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {COLS.map((c) => (
              <div key={c.h} className={c.h === "Contact" ? "col-span-2 sm:col-span-1" : ""}>
                <h2 className="mb-4 text-[13px] font-semibold">{c.h}</h2>
                <ul className="space-y-2.5 text-sm text-white/70">
                  {c.links.map(([label, href]) => (
                    <li key={label}>
                      <Link href={href} className="transition-colors hover:text-white">{label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/20 py-5 text-[13px] text-white/70">
          <span>© {new Date().getFullYear()} KrishiHaat. Farm-to-home harvest pre-orders.</span>
          <div className="flex gap-1.5">
            {SOCIAL.map((s) => (
              <a key={s.label} href={s.href} aria-label={s.label} target="_blank" rel="noreferrer" className="grid size-9 place-items-center rounded-lg bg-white/12 text-white transition-colors hover:bg-white/22">
                {s.el}
              </a>
            ))}
          </div>
          <span>{PAYMENTS_BY}</span>
        </div>
        <p className="pb-6 text-xs text-white/45">
          Photographs from Wikimedia Commons, Flickr and the WordPress Photo Directory (CC0, CC BY, CC BY-SA).
        </p>
      </div>
    </footer>
  )
}
