"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Clock, Loader2 } from "lucide-react"
import { useRouter } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { Controller, useForm, useWatch } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod"
import { isBdPhone } from "@/components/auth/phone"
import { UserAvatar } from "@/components/layout/user-menu"
import { Button, buttonVariants } from "@/components/ui/button"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Skeleton } from "@/components/ui/skeleton"
import { EmptyState } from "@/components/shared/empty-state"
import { ImageUpload } from "@/components/shared/image-upload"
import { PageHeader } from "@/components/shared/page-header"
import { StatusBadge } from "@/components/shared/status-badge"
import { ApiError } from "@/lib/api"
import { useSession } from "@/lib/auth-client"
import { DISTRICTS, ROLE_LABEL } from "@/lib/constants"
import { formatDate } from "@/lib/format"
import { authApi, useAuthQuery } from "@/lib/use-api"
import type { User } from "@/types"

const profileSchema = z.object({
  name: z.string().trim().min(1, "Enter your full name"),
  phone: z
    .string()
    .trim()
    .refine((v) => v === "" || isBdPhone(v), "Enter a valid Bangladeshi phone number, e.g. 01712-345678"),
  district: z.string().optional(),
  address: z.string().trim().optional(),
  farmName: z.string().trim().optional(),
  image: z.string().optional(),
})

type ProfileValues = z.infer<typeof profileSchema>

const emptyValues: ProfileValues = { name: "", phone: "", district: "", address: "", farmName: "", image: "" }

function valuesFromUser(user: User): ProfileValues {
  return {
    name: user.name ?? "",
    phone: user.phone ?? "",
    district: user.district ?? "",
    address: user.address ?? "",
    farmName: user.farmName ?? "",
    image: user.image ?? "",
  }
}

export default function ProfilePage() {
  const router = useRouter()
  const { refetch } = useSession()
  const { data: user, loading, error, reload } = useAuthQuery<User>("/users/me")
  const [saving, setSaving] = useState(false)
  const loadedFor = useRef<string | null>(null)

  const {
    register,
    handleSubmit,
    control,
    setValue,
    setError,
    reset,
    formState: { errors },
  } = useForm<ProfileValues>({ resolver: zodResolver(profileSchema), defaultValues: emptyValues })

  useEffect(() => {
    if (!user) return
    const key = user._id ?? user.id ?? user.email
    if (loadedFor.current !== key) {
      loadedFor.current = key
      reset(valuesFromUser(user))
    }
  }, [user, reset])

  const imageValue = useWatch({ control, name: "image" })
  const isOperator = user?.role === "operator"
  const waitingForVerification = !!user && user.role === "operator" && !user.isVerified

  const onSubmit = async (values: ProfileValues) => {
    if (!user) return
    setSaving(true)
    try {
      await authApi<User>("/users/me", {
        method: "PATCH",
        body: {
          name: values.name.trim(),
          image: values.image?.trim() || undefined,
          phone: values.phone.trim(),
          district: values.district || undefined,
          address: values.address?.trim() || undefined,
          farmName: isOperator ? values.farmName?.trim() || undefined : undefined,
        },
      })
      toast.success("Profile saved")
      await reload()
      // Refresh the session so the navbar/top bar show the new name and photo straight away.
      try {
        await refetch()
      } catch {
        // The profile itself is saved; the header catches up on the next navigation.
      }
      router.refresh()
    } catch (e) {
      if (e instanceof ApiError && e.errors?.length) {
        e.errors.forEach((fieldError) => {
          const path = fieldError.path as keyof ProfileValues
          if (path in emptyValues) setError(path, { message: fieldError.message })
        })
        toast.error(e.message)
      } else {
        toast.error(e instanceof Error ? e.message : "Could not save your profile. Please try again.")
      }
    } finally {
      setSaving(false)
    }
  }

  if (loading && !user) {
    return (
      <>
        <PageHeader title="Profile" description="Changes to your name and photo show in the navbar and here straight away." />
        <div className="grid items-start gap-4 lg:grid-cols-[1fr_1.6fr]" aria-busy="true" aria-label="Loading profile">
          <Skeleton className="h-72 w-full rounded-[12px]" />
          <Skeleton className="h-[420px] w-full rounded-[12px]" />
        </div>
      </>
    )
  }

  if (error && !user) {
    return (
      <>
        <PageHeader title="Profile" description="Changes to your name and photo show in the navbar and here straight away." />
        <section className="rounded-[12px] border bg-card shadow-xs">
          <EmptyState
            title="We couldn't load your profile"
            description={error}
            action={
              <button type="button" onClick={() => void reload()} className={buttonVariants({ variant: "outline", size: "sm" })}>
                Try again
              </button>
            }
          />
        </section>
      </>
    )
  }

  if (!user) return null

  return (
    <>
      <PageHeader title="Profile" description="Changes to your name and photo show in the navbar and here straight away." />

      {waitingForVerification && (
        <div className="flex items-start gap-3.5 rounded-[12px] border border-st-pending/40 bg-st-pending-bg px-4 py-3.5">
          <Clock className="mt-0.5 size-5 shrink-0 text-st-pending" aria-hidden />
          <div>
            <strong className="block text-sm font-semibold text-st-pending">Your account is waiting for admin verification.</strong>
            <p className="mt-0.5 text-sm text-st-pending/85">
              You can create batches after you are verified. We usually review new farmer groups within a day.
            </p>
          </div>
        </div>
      )}

      <div className="grid items-start gap-4 xl:grid-cols-[1fr_1.6fr]">
        <section className="grid content-start gap-4 rounded-[12px] border bg-card p-6 shadow-xs sm:p-7" aria-label="Account summary">
          <UserAvatar user={{ name: user.name, image: user.image }} className="size-14 text-lg" />
          <div>
            <h2 className="text-xl font-semibold tracking-tight">{user.name}</h2>
            <p className="mt-0.5 text-sm break-all text-muted-foreground">{user.email}</p>
          </div>
          <span className="w-fit rounded-full bg-muted px-2.5 py-0.5 text-[11px] font-medium">{ROLE_LABEL[user.role]}</span>
          <ul className="divide-y rounded-[10px] border">
            {isOperator && user.farmName && (
              <li className="flex items-center justify-between gap-4 px-3.5 py-2.5 text-sm">
                <span className="text-muted-foreground">Farm</span>
                <span className="text-right font-medium">{user.farmName}</span>
              </li>
            )}
            {user.district && (
              <li className="flex items-center justify-between gap-4 px-3.5 py-2.5 text-sm">
                <span className="text-muted-foreground">District</span>
                <span className="font-medium">{user.district}</span>
              </li>
            )}
            <li className="flex items-center justify-between gap-4 px-3.5 py-2.5 text-sm">
              <span className="text-muted-foreground">Verified</span>
              {user.role === "operator" ? (
                user.isVerified ? (
                  <StatusBadge status="verified" />
                ) : (
                  <StatusBadge status="waiting" />
                )
              ) : (
                <span className="font-medium">—</span>
              )}
            </li>
            {user.createdAt && (
              <li className="flex items-center justify-between gap-4 px-3.5 py-2.5 text-sm">
                <span className="text-muted-foreground">Joined</span>
                <span className="font-medium tabular-nums">{formatDate(user.createdAt)}</span>
              </li>
            )}
          </ul>
        </section>

        <form
          onSubmit={(e) => void handleSubmit(onSubmit)(e)}
          noValidate
          className="grid gap-4 rounded-[12px] border bg-card p-5 shadow-xs sm:grid-cols-2 sm:p-7"
          aria-label="Edit profile"
        >
          <Field data-invalid={!!errors.name}>
            <FieldLabel htmlFor="profile-name">Full name</FieldLabel>
            <Input id="profile-name" autoComplete="name" className="h-10" aria-invalid={!!errors.name} {...register("name")} />
            <FieldError errors={errors.name ? [errors.name] : []} />
          </Field>

          {isOperator && (
            <Field data-invalid={!!errors.farmName}>
              <FieldLabel htmlFor="profile-farm">Farm or group name</FieldLabel>
              <Input id="profile-farm" autoComplete="organization" placeholder="Barind Mango Growers" className="h-10" aria-invalid={!!errors.farmName} {...register("farmName")} />
              <FieldError errors={errors.farmName ? [errors.farmName] : []} />
            </Field>
          )}

          <Field>
            <FieldLabel htmlFor="profile-email">Email</FieldLabel>
            <Input id="profile-email" value={user.email} readOnly className="h-10 bg-muted/60" aria-describedby="profile-email-note" />
            <p id="profile-email-note" className="text-xs text-muted-foreground">
              Email cannot be changed.
            </p>
          </Field>

          <Field>
            <FieldLabel htmlFor="profile-role">Role</FieldLabel>
            <Input id="profile-role" value={ROLE_LABEL[user.role]} readOnly className="h-10 bg-muted/60" />
          </Field>

          <Field data-invalid={!!errors.phone}>
            <FieldLabel htmlFor="profile-phone">Phone</FieldLabel>
            <Input id="profile-phone" type="tel" autoComplete="tel" placeholder="01712-345678" className="h-10" aria-invalid={!!errors.phone} {...register("phone")} />
            <FieldError errors={errors.phone ? [errors.phone] : []} />
          </Field>

          <Controller
            control={control}
            name="district"
            render={({ field }) => (
              <Field data-invalid={!!errors.district}>
                <FieldLabel htmlFor="profile-district">District</FieldLabel>
                <Select value={field.value} onValueChange={(v) => field.onChange(v ?? "")}>
                  <SelectTrigger id="profile-district" className="h-10 w-full" aria-invalid={!!errors.district} aria-label="District">
                    <SelectValue placeholder="Select district" />
                  </SelectTrigger>
                  <SelectContent>
                    {DISTRICTS.map((d) => (
                      <SelectItem key={d} value={d}>
                        {d}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FieldError errors={errors.district ? [errors.district] : []} />
              </Field>
            )}
          />

          <Field data-invalid={!!errors.address} className="sm:col-span-2">
            <FieldLabel htmlFor="profile-address">Address</FieldLabel>
            <Input
              id="profile-address"
              autoComplete="street-address"
              placeholder="Village, upazila, district"
              className="h-10"
              aria-invalid={!!errors.address}
              {...register("address")}
            />
            <FieldError errors={errors.address ? [errors.address] : []} />
          </Field>

          <Field data-invalid={!!errors.image} className="sm:col-span-2">
            <FieldLabel htmlFor="profile-photo">Photo</FieldLabel>
            <ImageUpload
              value={imageValue || undefined}
              onChange={(url) => setValue("image", url, { shouldDirty: true, shouldValidate: true })}
              invalid={!!errors.image}
            />
            <FieldError errors={errors.image ? [errors.image] : []} />
          </Field>

          <div className="flex flex-wrap justify-end gap-2 sm:col-span-2">
            <Button type="button" variant="ghost" onClick={() => reset(valuesFromUser(user))} disabled={saving}>
              Discard
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? (
                <>
                  <Loader2 className="animate-spin" aria-hidden /> Saving…
                </>
              ) : (
                "Save changes"
              )}
            </Button>
          </div>
        </form>
      </div>
    </>
  )
}

