"use client"

import NumberFlow from "@number-flow/react"
import { zodResolver } from "@hookform/resolvers/zod"
import { ArrowRight, ChevronDown, Loader2, Lock, Minus, Plus } from "lucide-react"
import Link from "next/link"
import { useId, useState } from "react"
import { Controller, useForm, useWatch } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod"
import { Button, buttonVariants } from "@/components/ui/button"
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle } from "@/components/ui/drawer"
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Skeleton } from "@/components/ui/skeleton"
import { Textarea } from "@/components/ui/textarea"
import { ApiError } from "@/lib/api"
import { useSession } from "@/lib/auth-client"
import { DISTRICTS } from "@/lib/constants"
import { formatDate, kg, tk } from "@/lib/format"
import { authApi } from "@/lib/use-api"
import { GATEWAY_NAME, PAY_METHODS } from "@/lib/payment-gateway"
import type { Batch } from "@/types"
import { cn } from "cn"

type SessionUser = { name: string; email: string; phone?: string | null; district?: string | null; address?: string | null }

const BD_PHONE = /^(?:\+?88)?01[3-9]\d{8}$/
const cleanPhone = (v: string) => v.replace(/[\s-]/g, "")

function buildSchema(batch: Batch) {
  return z.object({
    buyerPhone: z
      .string()
      .trim()
      .min(1, "Enter your phone number")
      .refine((v) => BD_PHONE.test(cleanPhone(v)), "Enter a valid Bangladeshi phone number, e.g. 01712345678"),
    deliveryDistrict: z.string().min(1, "Choose your delivery district"),
    deliveryAddress: z.string().trim().min(8, "Enter your full delivery address"),
    quantityKg: z
      .number()
      .refine((v) => Number.isFinite(v) && Number.isInteger(v), "Whole kilos only")
      .min(batch.minOrderKg, `At least ${batch.minOrderKg} kg for this batch`)
      .max(Math.floor(batch.availableKg), `Only ${Math.floor(batch.availableKg)} kg left in this batch`),
  })
}

type FormValues = z.infer<ReturnType<typeof buildSchema>>

function harvestPassed(batch: Batch) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return new Date(batch.harvestDate).getTime() < today.getTime()
}

const noteCls = "flex items-start gap-2 text-[13px] text-muted-foreground"

function PreorderForm({
  batch,
  user,
  inDrawer = false,
  onClose,
}: {
  batch: Batch
  user: SessionUser
  inDrawer?: boolean
  onClose?: () => void
}) {
  const uid = useId().replace(/:/g, "")
  const [submitting, setSubmitting] = useState(false)
  const schema = buildSchema(batch)
  const {
    register,
    handleSubmit,
    control,
    setError,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      buyerPhone: user.phone ?? "",
      deliveryDistrict: DISTRICTS.includes(user.district as (typeof DISTRICTS)[number]) ? (user.district as string) : "",
      deliveryAddress: user.address ?? "",
      quantityKg: Math.min(batch.minOrderKg, Math.floor(batch.availableKg)),
    },
  })

  const watchedQty = useWatch({ control, name: "quantityKg" })
  const qty = typeof watchedQty === "number" && Number.isFinite(watchedQty) && watchedQty > 0 ? watchedQty : 0
  const subtotal = qty * batch.pricePerKg
  const total = subtotal + batch.deliveryCharge

  const onSubmit = async (values: FormValues) => {
    setSubmitting(true)
    try {
      const { data } = await authApi<{ orderId: string; tranId: string; gatewayUrl: string }>("/orders", {
        method: "POST",
        body: {
          batchId: batch._id,
          buyerPhone: cleanPhone(values.buyerPhone),
          deliveryAddress: values.deliveryAddress.trim(),
          deliveryDistrict: values.deliveryDistrict,
          quantityKg: values.quantityKg,
        },
      })
      toast.success("Order placed — taking you to payment")
      // Full-page redirect to the payment gateway (SSLCommerz or Stripe Checkout) is intentional here.
      // eslint-disable-next-line react-hooks/immutability
      window.location.href = data.gatewayUrl
    } catch (e) {
      setSubmitting(false)
      const msg = e instanceof Error ? e.message : "We couldn't place your order. Please try again."
      toast.error(msg)
      if (e instanceof ApiError && e.errors?.length) {
        const fields: (keyof FormValues)[] = ["buyerPhone", "deliveryDistrict", "deliveryAddress", "quantityKg"]
        for (const err of e.errors) {
          const field = fields.find((f) => err.path.includes(f))
          if (field) setError(field, { message: err.message })
        }
      }
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-4">
      {!inDrawer && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-surface px-4 py-3.5">
          <span className="text-sm tabular-nums">
            <b className="font-semibold">{tk(batch.pricePerKg)}/kg</b> · min {batch.minOrderKg} kg · {kg(Math.floor(batch.availableKg))} left
          </span>
          {onClose && (
            <button type="button" onClick={onClose} className="text-sm font-medium text-primary hover:underline hover:underline-offset-4">
              Back to details
            </button>
          )}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field>
          <FieldLabel htmlFor={`${uid}-name`}>Name</FieldLabel>
          <Input id={`${uid}-name`} value={user.name} readOnly className="h-11 bg-muted text-muted-foreground" />
        </Field>
        <Field>
          <FieldLabel htmlFor={`${uid}-email`}>Email</FieldLabel>
          <Input id={`${uid}-email`} value={user.email} readOnly className="h-11 bg-muted text-muted-foreground" />
        </Field>

        <Field data-invalid={!!errors.buyerPhone}>
          <FieldLabel htmlFor={`${uid}-phone`}>Phone</FieldLabel>
          <Input
            id={`${uid}-phone`}
            type="tel"
            autoComplete="tel"
            placeholder="01712345678"
            className="h-11"
            aria-invalid={!!errors.buyerPhone}
            {...register("buyerPhone")}
          />
          <FieldError>{errors.buyerPhone?.message}</FieldError>
        </Field>

        <Field data-invalid={!!errors.deliveryDistrict}>
          <FieldLabel htmlFor={`${uid}-district`}>Delivery district</FieldLabel>
          <div className="relative">
            <select
              id={`${uid}-district`}
              autoComplete="address-level1"
              className="h-11 w-full appearance-none rounded-lg border border-input bg-background px-3 pr-9 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30"
              aria-invalid={!!errors.deliveryDistrict}
              {...register("deliveryDistrict")}
            >
              <option value="" disabled>
                Select district
              </option>
              {DISTRICTS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
            <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground" />
          </div>
          <FieldError>{errors.deliveryDistrict?.message}</FieldError>
        </Field>

        <Field data-invalid={!!errors.deliveryAddress} className="sm:col-span-2">
          <FieldLabel htmlFor={`${uid}-address`}>Delivery address</FieldLabel>
          <Textarea
            id={`${uid}-address`}
            autoComplete="street-address"
            placeholder="House, road and area — e.g. House 7, Road 3, Block C, Mirpur 10, Dhaka 1216"
            className="min-h-[84px]"
            aria-invalid={!!errors.deliveryAddress}
            {...register("deliveryAddress")}
          />
          <FieldError>{errors.deliveryAddress?.message}</FieldError>
        </Field>

        <Field data-invalid={!!errors.quantityKg} className="sm:col-span-2">
          <FieldLabel htmlFor={`${uid}-quantity`}>Quantity (kg)</FieldLabel>
          <Controller
            name="quantityKg"
            control={control}
            render={({ field }) => {
              const current = typeof field.value === "number" && Number.isFinite(field.value) ? field.value : 0
              const clamp = (v: number) => Math.min(Math.floor(batch.availableKg), Math.max(batch.minOrderKg, v))
              return (
                <div className="grid h-12 grid-cols-[48px_1fr_48px] overflow-hidden rounded-lg border border-input bg-background shadow-xs focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 dark:bg-input/30">
                  <button
                    type="button"
                    aria-label="Less kilograms"
                    disabled={current <= batch.minOrderKg || submitting}
                    onClick={() => field.onChange(clamp(current - 1))}
                    className="grid place-items-center text-foreground/80 transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-40"
                  >
                    <Minus className="size-4" />
                  </button>
                  <input
                    id={`${uid}-quantity`}
                    inputMode="numeric"
                    aria-label="Kilograms"
                    value={Number.isFinite(field.value) ? field.value : ""}
                    onChange={(e) => {
                      const digits = e.target.value.replace(/[^0-9]/g, "")
                      field.onChange(digits === "" ? NaN : parseInt(digits, 10))
                    }}
                    onBlur={field.onBlur}
                    className="w-full border-x bg-transparent text-center text-[17px] font-semibold tabular-nums outline-none"
                  />
                  <button
                    type="button"
                    aria-label="More kilograms"
                    disabled={current >= Math.floor(batch.availableKg) || submitting}
                    onClick={() => field.onChange(clamp(current + 1))}
                    className="grid place-items-center text-foreground/80 transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-40"
                  >
                    <Plus className="size-4" />
                  </button>
                </div>
              )
            }}
          />
          <FieldDescription>
            Whole kilos, from {batch.minOrderKg} to {Math.floor(batch.availableKg)}.
          </FieldDescription>
          <FieldError>{errors.quantityKg?.message}</FieldError>
        </Field>
      </div>

      <div className="grid gap-2 rounded-xl border bg-surface px-4 py-4 tabular-nums sm:px-[18px]">
        <div className="flex items-center justify-between text-sm text-foreground/80">
          <span>
            {qty} kg × {tk(batch.pricePerKg)}
          </span>
          <span>{tk(subtotal)}</span>
        </div>
        <div className="flex items-center justify-between text-sm text-foreground/80">
          <span>Delivery</span>
          <span>{tk(batch.deliveryCharge)}</span>
        </div>
        <div className="mt-1.5 flex items-baseline justify-between border-t pt-3">
          <span className="font-medium">Total</span>
          <b className="text-[28px] font-semibold tracking-tight">
            ৳<NumberFlow value={total} locales="en-IN" />
          </b>
        </div>
      </div>

      <div className="grid gap-2.5">
        <Button type="submit" size="lg" disabled={submitting} className="h-14 w-full rounded-[10px] text-base">
          {submitting ? (
            <>
              <Loader2 className="animate-spin" /> Redirecting to payment…
            </>
          ) : (
            <>
              Continue to payment <ArrowRight />
            </>
          )}
        </Button>
        <p className={noteCls}>
          <Lock aria-hidden className="mt-0.5 size-3.5 shrink-0" />
          You’ll pay on {GATEWAY_NAME} with {PAY_METHODS}. Your kilos are held only after the payment is confirmed.
        </p>
      </div>
    </form>
  )
}

/**
 * Pre-order entry point on the batch detail page: login / role / availability
 * states first, then the order form (inline on desktop, Vaul drawer on phones).
 */
export function PreorderPanel({ batch }: { batch: Batch }) {
  const { data: session, isPending } = useSession()
  const [mode, setMode] = useState<"closed" | "inline" | "drawer">("closed")

  const user = session?.user
  const role = (user as { role?: string } | undefined)?.role ?? "user"
  const isStaff = role === "operator" || role === "admin"
  const soldOut = batch.availableKg <= 0
  const passed = harvestPassed(batch)
  const belowMinimum = !soldOut && batch.availableKg < batch.minOrderKg

  if (isPending) {
    return (
      <div className="grid gap-2.5">
        <Skeleton className="h-14 w-full rounded-[10px]" />
        <Skeleton className="h-4 w-3/4" />
      </div>
    )
  }

  const unavailable: { label: string; reason: string } | null = soldOut
    ? { label: "Sold out", reason: `All ${kg(batch.totalKg)} have been booked.` }
    : batch.status !== "open"
      ? { label: "Orders closed", reason: "This batch is no longer open for orders." }
      : passed
        ? { label: "Orders closed", reason: `Orders closed on ${formatDate(batch.harvestDate)}.` }
        : belowMinimum
          ? { label: "Orders closed", reason: `Only ${kg(Math.floor(batch.availableKg))} left — below the ${batch.minOrderKg} kg minimum order.` }
          : null

  if (unavailable) {
    return (
      <div className="grid gap-2.5">
        <Button disabled size="lg" className="h-14 w-full rounded-[10px] text-base">
          {unavailable.label}
        </Button>
        <p className={noteCls}>
          <Lock aria-hidden className="mt-0.5 size-3.5 shrink-0" />
          {unavailable.reason}
        </p>
      </div>
    )
  }

  if (isStaff) {
    return (
      <div className="grid gap-2.5">
        <Button disabled size="lg" className="h-14 w-full rounded-[10px] text-base">
          Pre-order now
        </Button>
        <p className={noteCls}>Only buyers can place orders.</p>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="grid gap-2.5">
        <Link
          href={`/login?redirect=${encodeURIComponent(`/batches/${batch._id}`)}`}
          className={cn(buttonVariants({ size: "lg" }), "h-14 w-full rounded-[10px] text-base")}
        >
          Log in to pre-order
        </Link>
        <p className={noteCls}>
          <Lock aria-hidden className="mt-0.5 size-3.5 shrink-0" />
          Pay with {PAY_METHODS} through {GATEWAY_NAME}. If the harvest fails, every paid order is refunded.
        </p>
      </div>
    )
  }

  const sessionUser: SessionUser = {
    name: user.name ?? "",
    email: user.email ?? "",
    phone: (user as { phone?: string | null }).phone,
    district: (user as { district?: string | null }).district,
    address: (user as { address?: string | null }).address,
  }

  const openForm = () => {
    if (typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches) setMode("drawer")
    else setMode("inline")
  }

  if (mode === "inline") {
    return <PreorderForm batch={batch} user={sessionUser} onClose={() => setMode("closed")} />
  }

  return (
    <>
      <div className="grid gap-2.5">
        <Button type="button" size="lg" onClick={openForm} className="h-14 w-full rounded-[10px] text-base">
          Pre-order now <ArrowRight />
        </Button>
        <p className={noteCls}>
          <Lock aria-hidden className="mt-0.5 size-3.5 shrink-0" />
          Pay with {PAY_METHODS} through {GATEWAY_NAME}. If the harvest fails, every paid order is refunded.
        </p>
      </div>

      <Drawer open={mode === "drawer"} onOpenChange={(open) => !open && setMode("closed")}>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Pre-order {batch.cropName}</DrawerTitle>
            <DrawerDescription>
              {tk(batch.pricePerKg)}/kg · min {batch.minOrderKg} kg · {kg(Math.floor(batch.availableKg))} left
            </DrawerDescription>
          </DrawerHeader>
          <div className="overflow-y-auto px-4 pb-6">
            {mode === "drawer" && <PreorderForm batch={batch} user={sessionUser} inDrawer />}
          </div>
        </DrawerContent>
      </Drawer>
    </>
  )
}
