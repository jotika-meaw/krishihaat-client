import Image from "next/image"
import { Logo } from "@/components/layout/logo"

/**
 * Split auth layout from the approved design: rounded photo panel on the left
 * (hidden on phones/tablets) with the logo and a short quote, form on the right.
 * Each page passes its own photo and quote.
 */
export function AuthShell({ image, quote, caption, children }: { image: string; quote: string; caption: string; children: React.ReactNode }) {
  return (
    <div className="grid min-h-dvh bg-background lg:grid-cols-2">
      <aside className="relative m-3 hidden overflow-hidden rounded-3xl lg:block">
        <Image src={image} alt="" fill priority sizes="50vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/60" />
        <div className="absolute inset-x-8 top-7 z-10">
          <Logo className="text-white" />
        </div>
        <div className="absolute inset-x-8 bottom-8 z-10 grid max-w-md gap-2 text-white">
          <p className="text-[26px] leading-tight font-semibold tracking-tight">{quote}</p>
          <span className="text-[13px] text-white/70">{caption}</span>
        </div>
      </aside>
      <main className="flex items-center justify-center px-4 py-10 sm:px-8 lg:py-14">
        <div className="w-full max-w-[400px]">{children}</div>
      </main>
    </div>
  )
}
