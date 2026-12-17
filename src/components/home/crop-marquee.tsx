import Image from "next/image"
import { Marquee } from "@/components/ui/marquee"
import { initials } from "@/lib/format"
import type { Crop } from "@/types"

export function CropMarquee({ crops }: { crops: Crop[] }) {
  if (crops.length === 0) return null
  return (
    <section aria-label="Crops on KrishiHaat" className="mt-10 overflow-hidden sm:mt-14">
      <Marquee
        pauseOnHover
        repeat={2}
        className="[--duration:45s] [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]"
      >
        {crops.map((crop) => (
          <span
            key={crop._id}
            className="inline-flex h-12 items-center gap-2.5 rounded-full border bg-background pr-4 pl-1.5 text-sm whitespace-nowrap shadow-xs"
          >
            {crop.image ? (
              <span className="relative size-9 shrink-0 overflow-hidden rounded-full bg-muted">
                <Image src={crop.image} alt="" fill sizes="36px" className="object-cover" />
              </span>
            ) : (
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-tint text-xs font-semibold text-primary">
                {initials(crop.name)}
              </span>
            )}
            <b className="font-semibold tracking-tight">{crop.name}</b>
            <span className="text-muted-foreground">{crop.category}</span>
          </span>
        ))}
      </Marquee>
    </section>
  )
}
