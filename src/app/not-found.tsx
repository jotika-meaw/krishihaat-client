import Link from "next/link"
import { ArrowRight, House } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { Logo } from "@/components/layout/logo"

function FieldIllustration() {
  return (
    <svg
      viewBox="0 0 560 420"
      role="img"
      aria-label="An empty ploughed field with a signpost reading 404"
      className="h-auto w-full"
    >
      <rect width="560" height="420" className="fill-surface" />
      <circle cx="440" cy="96" r="42" fill="none" className="stroke-primary/30" strokeWidth="3" />
      {Array.from({ length: 7 }, (_, i) => (
        <path
          key={i}
          d={`M${-40 + i * 10} ${250 + i * 26} Q 280 ${226 + i * 22} ${600 - i * 10} ${250 + i * 26}`}
          fill="none"
          className={i % 2 ? "stroke-primary/30" : "stroke-primary"}
          strokeWidth="3"
        />
      ))}
      <path d="M170 286V150" className="stroke-primary" strokeWidth="6" />
      <rect x="104" y="140" width="150" height="62" rx="6" className="fill-primary" />
      <text x="179" y="184" textAnchor="middle" fontSize="40" fontWeight="600" className="fill-primary-foreground">
        404
      </text>
      <path
        d="M400 300v-54M400 262c-14-2-22-10-24-24 14 2 22 10 24 24Zm0 0c14-2 22-10 24-24-14 2-22-10-24-24Z"
        className="stroke-primary fill-primary"
        strokeWidth="3"
      />
    </svg>
  )
}

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-7xl flex-col px-4 sm:px-6 lg:px-10">
      <header className="flex h-16 items-center">
        <Logo />
      </header>
      <section className="grid flex-1 items-center gap-10 py-12 lg:grid-cols-2 lg:gap-14">
        <div>
          <h1 className="max-w-[13ch] text-4xl leading-[1.05] font-semibold tracking-[-0.04em] text-balance sm:text-5xl lg:text-[52px]">
            This field hasn’t been planted
          </h1>
          <p className="mt-5 max-w-[42ch] text-lg leading-relaxed text-muted-foreground">
            The page you’re looking for doesn’t exist, or the batch has been taken down by its farmer group.
          </p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <Link href="/" className={buttonVariants({ size: "lg" })}>
              <House className="size-4" aria-hidden /> Back to home
            </Link>
            <Link href="/batches" className={buttonVariants({ variant: "outline", size: "lg" })}>
              Browse harvests <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
        <div className="overflow-hidden rounded-[24px] border bg-surface">
          <FieldIllustration />
        </div>
      </section>
    </main>
  )
}
