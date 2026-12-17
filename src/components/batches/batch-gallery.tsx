"use client"

import Image from "next/image"
import { useState } from "react"
import type { Batch } from "@/types"
import { cn } from "cn"

/** Large batch photo with a thumbnail row (the same photo is reused for each thumb). */
export function BatchGallery({ batch }: { batch: Batch }) {
  const [active, setActive] = useState(0)
  const thumbs = [batch.image, batch.image, batch.image]

  return (
    <div className="grid gap-3">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] border bg-muted sm:aspect-[4/3.4]">
        <Image
          src={batch.image}
          alt={batch.title}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 55vw"
          className="object-cover"
        />
      </div>
      <div className="hidden grid-cols-3 gap-3 sm:grid" aria-label="Batch photos">
        {thumbs.map((src, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Photo ${i + 1} of ${batch.cropName}`}
            aria-pressed={active === i}
            onClick={() => setActive(i)}
            className={cn(
              "relative aspect-[4/3] overflow-hidden rounded-xl opacity-70 ring-1 ring-border transition hover:opacity-100",
              active === i && "opacity-100 ring-2 ring-primary",
            )}
          >
            <Image src={src} alt="" fill sizes="200px" className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  )
}
