import { ArrowRight, Home } from "lucide-react"
import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"

export default function BatchNotFound() {
  return (
    <main className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-10 lg:py-20">
      <div>
        <h1 className="text-4xl leading-[1.05] font-semibold tracking-[-0.045em] sm:text-[52px]">This field hasn’t been planted</h1>
        <p className="mt-5 max-w-[42ch] text-lg text-muted-foreground">
          The page you’re looking for doesn’t exist, or the batch has been taken down by its farmer group.
        </p>
        <div className="mt-7 flex flex-wrap gap-2.5">
          <Link href="/" className={buttonVariants({ size: "lg" })}>
            <Home /> Back to home
          </Link>
          <Link href="/batches" className={buttonVariants({ variant: "outline", size: "lg" })}>
            Browse harvests <ArrowRight />
          </Link>
        </div>
      </div>

      <svg viewBox="0 0 560 420" role="img" aria-label="An empty ploughed field with a signpost reading 404" className="h-auto w-full rounded-3xl">
        <rect width="560" height="420" rx="24" className="fill-surface" />
        <circle cx="440" cy="96" r="42" fill="none" className="stroke-primary/30" strokeWidth="3" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <path
            key={i}
            d={`M${-40 + i * 10} ${250 + i * 26} Q 280 ${226 + i * 22} ${600 - i * 10} ${250 + i * 26}`}
            fill="none"
            className={i % 2 ? "stroke-primary/30" : "stroke-primary"}
            strokeWidth="3"
          />
        ))}
        <path d="M170 286V150" className="stroke-primary" strokeWidth="6" />
        <rect x="104" y="140" width="150" height="62" rx="8" className="fill-primary" />
        <text x="179" y="184" textAnchor="middle" fontSize="40" fontWeight="600" className="fill-background">
          404
        </text>
        <path d="M400 300v-54M400 262c-14-2-22-10-24-24 14 2 22 10 24 24Zm0 0c14-2 22-10 24-24-14 2-22 10-24 24Z" className="stroke-primary" strokeWidth="3" fill="none" />
      </svg>
    </main>
  )
}
