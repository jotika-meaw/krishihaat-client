"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2 } from "lucide-react"
import { useEffect } from "react"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod"
import { ImageUpload } from "@/components/shared/image-upload"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { CATEGORIES, type Category } from "@/lib/constants"
import type { Crop } from "@/types"

export type CropFormValues = {
  name: string
  category: Category
  image: string
  season: string
  description: string
  isActive: boolean
}

const schema = z.object({
  name: z.string().trim().min(2, "Give the crop a name"),
  category: z.enum(CATEGORIES, { message: "Choose a category" }),
  image: z.string().min(1, "Add a crop image"),
  season: z.string().trim().min(3, "e.g. May to July"),
  description: z.string().trim().min(5, "Write a short description"),
  isActive: z.boolean(),
})

const emptyValues: CropFormValues = { name: "", category: "Fruit", image: "", season: "", description: "", isActive: true }

export function CropFormDialog({
  open,
  onOpenChange,
  crop,
  onSubmit,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  crop?: Crop | null
  onSubmit: (values: CropFormValues) => Promise<void>
}) {
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CropFormValues>({ resolver: zodResolver(schema), defaultValues: emptyValues })

  useEffect(() => {
    if (open) {
      reset(
        crop
          ? { name: crop.name, category: crop.category, image: crop.image, season: crop.season, description: crop.description, isActive: crop.isActive }
          : emptyValues,
      )
    }
  }, [open, crop, reset])

  const submit = handleSubmit(async (values) => {
    try {
      await onSubmit(values)
      onOpenChange(false)
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not save the crop.")
    }
  })

  const categories = CATEGORIES.map((c) => ({ value: c, label: c }))

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-lg">
        <form onSubmit={submit} noValidate>
          <DialogHeader>
            <DialogTitle>{crop ? "Edit crop" : "Add a crop"}</DialogTitle>
            <DialogDescription>The master list farmer groups create batches from.</DialogDescription>
          </DialogHeader>

          <div className="grid gap-5 py-5 sm:grid-cols-2">
            <Field data-invalid={!!errors.name}>
              <FieldLabel htmlFor="crop-name">Name</FieldLabel>
              <Input id="crop-name" placeholder="e.g. Fazli Mango" aria-invalid={!!errors.name} {...register("name")} />
              <FieldError errors={[errors.name]} />
            </Field>

            <Field data-invalid={!!errors.category}>
              <FieldLabel htmlFor="crop-category">Category</FieldLabel>
              <Controller
                name="category"
                control={control}
                render={({ field }) => (
                  <Select items={categories} value={field.value} onValueChange={(v) => field.onChange(v)}>
                    <SelectTrigger id="crop-category" className="w-full">
                      <SelectValue placeholder="Choose a category" />
                    </SelectTrigger>
                    <SelectContent>
                      {CATEGORIES.map((c) => (
                        <SelectItem key={c} value={c}>
                          {c}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              <FieldError errors={[errors.category]} />
            </Field>

            <Field data-invalid={!!errors.season}>
              <FieldLabel htmlFor="crop-season">Season</FieldLabel>
              <Input id="crop-season" placeholder="e.g. July to August" aria-invalid={!!errors.season} {...register("season")} />
              <FieldError errors={[errors.season]} />
            </Field>

            <Field orientation="horizontal" className="items-end pb-1">
              <Controller
                name="isActive"
                control={control}
                render={({ field }) => (
                  <>
                    <Checkbox id="crop-active" checked={field.value} onCheckedChange={(v) => field.onChange(v === true)} />
                    <FieldLabel htmlFor="crop-active">Active</FieldLabel>
                  </>
                )}
              />
            </Field>

            <Field data-invalid={!!errors.image} className="sm:col-span-2">
              <FieldLabel>Image</FieldLabel>
              <Controller
                name="image"
                control={control}
                render={({ field }) => <ImageUpload value={field.value} onChange={field.onChange} invalid={!!errors.image} />}
              />
              <FieldError errors={[errors.image]} />
            </Field>

            <Field data-invalid={!!errors.description} className="sm:col-span-2">
              <FieldLabel htmlFor="crop-description">Short description</FieldLabel>
              <Textarea id="crop-description" rows={3} placeholder="A very large late-season mango from Rajshahi…" aria-invalid={!!errors.description} {...register("description")} />
              <FieldError errors={[errors.description]} />
            </Field>
          </div>

          <DialogFooter>
            <Button type="button" variant="ghost" onClick={() => onOpenChange(false)} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="animate-spin" />}
              {isSubmitting ? "Saving…" : crop ? "Save crop" : "Add crop"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
