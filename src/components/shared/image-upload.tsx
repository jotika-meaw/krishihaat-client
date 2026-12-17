"use client"

import { ImageUp, Loader2 } from "lucide-react"
import Image from "next/image"
import { useId, useState } from "react"
import { toast } from "sonner"
import { Input } from "@/components/ui/input"
import { uploadImage } from "@/lib/imgbb"
import { cn } from "cn"

/** Drop or choose an image (uploaded to ImgBB), or paste a URL. Calls onChange with the final URL. */
export function ImageUpload({ value, onChange, className, invalid }: { value?: string; onChange: (url: string) => void; className?: string; invalid?: boolean }) {
  const id = useId()
  const [busy, setBusy] = useState(false)
  const [drag, setDrag] = useState(false)

  const handle = async (file?: File) => {
    if (!file) return
    setBusy(true)
    try {
      onChange(await uploadImage(file))
      toast.success("Image uploaded")
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Upload failed")
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className={cn("space-y-2", className)}>
      <label
        htmlFor={id}
        onDragOver={(e) => { e.preventDefault(); setDrag(true) }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => { e.preventDefault(); setDrag(false); void handle(e.dataTransfer.files[0]) }}
        className={cn(
          "relative flex min-h-36 cursor-pointer flex-col items-center justify-center gap-1.5 overflow-hidden rounded-xl border-[1.5px] border-dashed bg-surface p-4 text-center text-sm text-muted-foreground transition-colors hover:border-primary/50",
          drag && "border-primary bg-brand-tint",
          invalid && "border-destructive",
        )}
      >
        {value ? (
          <Image src={value} alt="Selected image" fill sizes="400px" className="object-cover" />
        ) : busy ? (
          <Loader2 className="size-6 animate-spin text-primary" />
        ) : (
          <>
            <ImageUp className="size-6 text-primary" />
            <b className="font-medium text-foreground">Drop a photo or choose a file</b>
            <span className="text-xs">JPG or PNG, up to 5 MB</span>
          </>
        )}
        <input id={id} type="file" accept="image/*" className="sr-only" onChange={(e) => void handle(e.target.files?.[0])} />
      </label>
      <Input placeholder="…or paste an image URL" value={value ?? ""} onChange={(e) => onChange(e.target.value)} aria-label="Image URL" />
    </div>
  )
}
