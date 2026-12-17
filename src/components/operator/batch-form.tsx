"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2, Sparkles } from "lucide-react"
import { useMemo, useState } from "react"
import { Controller, useForm, useWatch } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod"
import { BatchCard } from "@/components/batches/batch-card"
import { Button } from "@/components/ui/button"
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { ImageUpload } from "@/components/shared/image-upload"
import { DISTRICTS } from "@/lib/constants"
import { authApi } from "@/lib/use-api"
import type { Batch, Crop } from "@/types"

export type BatchFormValues = {
  cropId: string
  title: string
  description: string
  image: string
  district: string
  harvestDate: string
  totalKg: number
  pricePerKg: number
  minOrderKg: number
  deliveryCharge: number
}

function batchSchema(minTotalKg: number) {
  return z
    .object({
      cropId: z.string().min(1, "Choose a crop"),
      title: z.string().trim().min(5, "Give the batch a clearer title"),
      description: z.string().trim().min(10, "Write a little more about this batch"),
      image: z.string().min(1, "Add a batch image"),
      district: z.string().min(1, "Choose a district"),
      harvestDate: z
        .string()
        .min(1, "Choose a harvest date")
        .refine((v) => {
          const d = new Date(`${v}T00:00:00`)
          const today = new Date()
          today.setHours(0, 0, 0, 0)
          return !Number.isNaN(d.getTime()) && d >= today
        }, "Pick a future harvest date"),
      totalKg: z
        .number()
        .positive("Must be a positive number")
        .refine((v) => v >= minTotalKg, `At least ${minTotalKg} kg is already sold — total can't go below that`),
      pricePerKg: z.number().positive("Must be a positive number"),
      minOrderKg: z.number().positive("Must be a positive number"),
      deliveryCharge: z.number().min(0, "Must be 0 or more"),
    })
    .superRefine((v, ctx) => {
      if (v.minOrderKg > v.totalKg) {
        ctx.addIssue({
          code: "custom",
          path: ["minOrderKg"],
          message: "Minimum order can't be more than the total kg",
        })
      }
    })
}

const toDateInput = (iso?: string) => (iso ? iso.slice(0, 10) : "")

/** Placeholder date for the live preview before a harvest date is picked. */
const PREVIEW_DATE = new Date(Date.now() + 30 * 86_400_000).toISOString()

/** Add / edit batch form. `onSubmit` throws on failure (the form toasts the error). */
export function BatchForm({
  crops,
  initial,
  operator,
  soldKg = 0,
  submitLabel,
  preview = false,
  onSubmit,
  onCancel,
}: {
  crops: Crop[]
  initial?: Batch
  operator?: { name?: string | null; email?: string | null; farmName?: string | null }
  soldKg?: number
  submitLabel: string
  preview?: boolean
  onSubmit: (values: BatchFormValues) => Promise<void>
  onCancel?: () => void
}) {
  const schema = useMemo(() => batchSchema(soldKg), [soldKg])
  const {
    register,
    handleSubmit,
    control,
    getValues,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<BatchFormValues>({
    resolver: zodResolver(schema),
    defaultValues: initial
      ? {
          cropId: initial.cropId,
          title: initial.title,
          description: initial.description,
          image: initial.image,
          district: initial.district,
          harvestDate: toDateInput(initial.harvestDate),
          totalKg: initial.totalKg,
          pricePerKg: initial.pricePerKg,
          minOrderKg: initial.minOrderKg,
          deliveryCharge: initial.deliveryCharge,
        }
      : { cropId: "", title: "", description: "", image: "", district: "", harvestDate: "", totalKg: 0, pricePerKg: 0, minOrderKg: 0, deliveryCharge: 0 },
  })

  const [keywords, setKeywords] = useState("")
  const [aiBusy, setAiBusy] = useState(false)
  const watching = useWatch({ control }) as BatchFormValues

  const writeWithAI = async () => {
    const { cropId, district } = getValues()
    if (!cropId || !district) {
      toast.error("Choose a crop and district first, then write with AI.")
      return
    }
    setAiBusy(true)
    try {
      const { data } = await authApi<{ description: string }>("/ai/batch-description", {
        method: "POST",
        body: { cropId, district, keywords: keywords.trim() },
      })
      setValue("description", data.description, { shouldValidate: true, shouldDirty: true })
      toast.success("AI draft added — give it a read before publishing.")
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "AI writing failed. Please try again.")
    } finally {
      setAiBusy(false)
    }
  }

  const submit = handleSubmit(async (values) => {
    try {
      await onSubmit(values)
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not save the batch.")
    }
  })

  const selectedCrop = crops.find((c) => c._id === watching.cropId)
  const previewBatch: Batch = {
    _id: "preview",
    cropId: watching.cropId || "preview",
    cropName: selectedCrop?.name ?? "Your crop",
    category: selectedCrop?.category ?? "Fruit",
    title: watching.title?.trim() || "Your batch title",
    description: watching.description ?? "",
    image: watching.image || "/images/rajshahi-mango-in-the-garden.jpg",
    district: watching.district || "Rajshahi",
    harvestDate: watching.harvestDate ? new Date(`${watching.harvestDate}T00:00:00`).toISOString() : PREVIEW_DATE,
    totalKg: watching.totalKg > 0 ? watching.totalKg : 1000,
    availableKg: watching.totalKg > 0 ? watching.totalKg : 1000,
    pricePerKg: watching.pricePerKg > 0 ? watching.pricePerKg : 0,
    minOrderKg: watching.minOrderKg > 0 ? watching.minOrderKg : 1,
    deliveryCharge: watching.deliveryCharge > 0 ? watching.deliveryCharge : 0,
    status: "open",
    operatorName: operator?.name ?? "",
    operatorEmail: operator?.email ?? "",
    farmName: operator?.farmName || operator?.name || "Your farm",
    createdAt: PREVIEW_DATE,
  }

  const cropOptions = crops.map((c) => ({ value: c._id, label: c.name }))
  const districtOptions = DISTRICTS.map((d) => ({ value: d, label: d }))

  const form = (
    <form onSubmit={submit} className="rounded-xl border bg-card p-5 shadow-xs sm:p-7" noValidate>
      {operator && (
        <div className="mb-6 rounded-lg border bg-surface px-4 py-3 text-sm">
          <span className="text-muted-foreground">Posted by (from your account)</span>
          <p className="mt-0.5 font-medium">
            {operator.name} · {operator.email}
          </p>
          {operator.farmName && <p className="font-medium">{operator.farmName}</p>}
        </div>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field data-invalid={!!errors.cropId}>
          <FieldLabel htmlFor="batch-crop">Crop</FieldLabel>
          <Controller
            name="cropId"
            control={control}
            render={({ field }) => (
              <Select items={cropOptions} value={field.value || undefined} onValueChange={(v) => field.onChange(v ?? "")}>
                <SelectTrigger id="batch-crop" className="w-full">
                  <SelectValue placeholder="Choose a crop" />
                </SelectTrigger>
                <SelectContent>
                  {crops.map((c) => (
                    <SelectItem key={c._id} value={c._id}>
                      {c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          <FieldDescription>Only active crops are listed.</FieldDescription>
          <FieldError errors={[errors.cropId]} />
        </Field>

        <Field data-invalid={!!errors.district}>
          <FieldLabel htmlFor="batch-district">District</FieldLabel>
          <Controller
            name="district"
            control={control}
            render={({ field }) => (
              <Select items={districtOptions} value={field.value || undefined} onValueChange={(v) => field.onChange(v ?? "")}>
                <SelectTrigger id="batch-district" className="w-full">
                  <SelectValue placeholder="Choose a district" />
                </SelectTrigger>
                <SelectContent>
                  {DISTRICTS.map((d) => (
                    <SelectItem key={d} value={d}>
                      {d}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          <FieldError errors={[errors.district]} />
        </Field>

        <Field data-invalid={!!errors.title} className="sm:col-span-2">
          <FieldLabel htmlFor="batch-title">Title</FieldLabel>
          <Input id="batch-title" placeholder="e.g. Rajshahi Himsagar Mango, early harvest" aria-invalid={!!errors.title} {...register("title")} />
          <FieldError errors={[errors.title]} />
        </Field>

        <Field data-invalid={!!errors.description} className="sm:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <FieldLabel htmlFor="batch-description">Description</FieldLabel>
            <div className="flex items-center gap-2">
              <Input
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
                placeholder="Keywords for AI, e.g. tree-ripened, no carbide"
                aria-label="Keywords for AI description"
                className="h-8 w-56"
              />
              <Button type="button" variant="outline" size="sm" onClick={() => void writeWithAI()} disabled={aiBusy}>
                {aiBusy ? <Loader2 className="animate-spin" /> : <Sparkles />}
                {aiBusy ? "Writing…" : "Write with AI"}
              </Button>
            </div>
          </div>
          <Textarea id="batch-description" rows={4} placeholder="How it is grown, picked and packed…" aria-invalid={!!errors.description} {...register("description")} />
          <FieldDescription>AI drafts from the crop, district and your keywords. Edit before publishing.</FieldDescription>
          <FieldError errors={[errors.description]} />
        </Field>

        <Field data-invalid={!!errors.image} className="sm:col-span-2">
          <FieldLabel>Batch image</FieldLabel>
          <Controller
            name="image"
            control={control}
            render={({ field }) => <ImageUpload value={field.value} onChange={field.onChange} invalid={!!errors.image} />}
          />
          <FieldDescription>Landscape works best, at least 1200 px wide.</FieldDescription>
          <FieldError errors={[errors.image]} />
        </Field>

        <Field data-invalid={!!errors.harvestDate}>
          <FieldLabel htmlFor="batch-harvest">Harvest date</FieldLabel>
          <Input id="batch-harvest" type="date" aria-invalid={!!errors.harvestDate} {...register("harvestDate")} />
          <FieldDescription>Must be a future date. Orders close on this day.</FieldDescription>
          <FieldError errors={[errors.harvestDate]} />
        </Field>

        <Field data-invalid={!!errors.totalKg}>
          <FieldLabel htmlFor="batch-total">Total kg</FieldLabel>
          <Input id="batch-total" type="number" inputMode="decimal" step="any" min={0} className="tabular-nums" aria-invalid={!!errors.totalKg} {...register("totalKg", { valueAsNumber: true })} />
          {soldKg > 0 && <FieldDescription>{soldKg.toLocaleString("en-IN")} kg already sold — total can&apos;t go below that.</FieldDescription>}
          <FieldError errors={[errors.totalKg]} />
        </Field>

        <Field data-invalid={!!errors.pricePerKg}>
          <FieldLabel htmlFor="batch-price">Price per kg (৳)</FieldLabel>
          <Input id="batch-price" type="number" inputMode="decimal" step="any" min={0} className="tabular-nums" aria-invalid={!!errors.pricePerKg} {...register("pricePerKg", { valueAsNumber: true })} />
          <FieldError errors={[errors.pricePerKg]} />
        </Field>

        <Field data-invalid={!!errors.minOrderKg}>
          <FieldLabel htmlFor="batch-min">Minimum order (kg)</FieldLabel>
          <Input id="batch-min" type="number" inputMode="decimal" step="any" min={0} className="tabular-nums" aria-invalid={!!errors.minOrderKg} {...register("minOrderKg", { valueAsNumber: true })} />
          <FieldError errors={[errors.minOrderKg]} />
        </Field>

        <Field data-invalid={!!errors.deliveryCharge}>
          <FieldLabel htmlFor="batch-delivery">Delivery charge (৳)</FieldLabel>
          <Input id="batch-delivery" type="number" inputMode="decimal" step="any" min={0} className="tabular-nums" aria-invalid={!!errors.deliveryCharge} {...register("deliveryCharge", { valueAsNumber: true })} />
          <FieldDescription>Charged once per order, whatever the quantity.</FieldDescription>
          <FieldError errors={[errors.deliveryCharge]} />
        </Field>
      </div>

      <div className="mt-7 flex flex-col-reverse justify-end gap-2 sm:flex-row">
        {onCancel && (
          <Button type="button" variant="ghost" onClick={onCancel} disabled={isSubmitting}>
            Cancel
          </Button>
        )}
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting && <Loader2 className="animate-spin" />}
          {isSubmitting ? "Saving…" : submitLabel}
        </Button>
      </div>
    </form>
  )

  if (!preview) return form

  return (
    <div className="grid items-start gap-6 xl:grid-cols-[1.55fr_1fr]">
      {form}
      <aside className="hidden xl:block">
        <h2 className="mb-3 text-[13px] font-medium tracking-wide text-muted-foreground uppercase">Buyers will see</h2>
        <div className="pointer-events-none max-w-[380px]">
          <BatchCard batch={previewBatch} />
        </div>
      </aside>
    </div>
  )
}
