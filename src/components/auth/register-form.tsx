"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Check, Loader2, ShieldCheck, X } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { Controller, useForm, useWatch } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod"
import { GoogleButton } from "@/components/auth/google-button"
import { isBdPhone } from "@/components/auth/phone"
import { Logo } from "@/components/layout/logo"
import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { signUp } from "@/lib/auth-client"
import { DISTRICTS, dashboardPath } from "@/lib/constants"
import { cn } from "cn"

const registerSchema = z
  .object({
    name: z.string().trim().min(1, "Enter your full name"),
    email: z
      .string()
      .trim()
      .min(1, "Email is required")
      .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter a valid email address"),
    password: z
      .string()
      .min(6, "Use at least 6 characters")
      .refine((v) => /[a-z]/.test(v), "Add one lowercase letter")
      .refine((v) => /[A-Z]/.test(v), "Add one uppercase letter"),
    phone: z.string().trim().refine((v) => isBdPhone(v), "Enter a valid Bangladeshi phone number, e.g. 01712-345678"),
    district: z.string().min(1, "Choose your district"),
    farmName: z.string().trim().optional(),
    role: z.enum(["user", "operator"]),
  })
  .refine((d) => d.role !== "operator" || (d.farmName?.trim().length ?? 0) >= 2, {
    path: ["farmName"],
    message: "Farm or group name is required for farmer groups",
  })

type RegisterValues = z.infer<typeof registerSchema>

const ROLE_OPTIONS = [
  { value: "user" as const, label: "Buyer", hint: "Pre-order harvests" },
  { value: "operator" as const, label: "Farmer group", hint: "Sell your harvest" },
]

export function RegisterForm({ initialRole = "user" }: { initialRole?: "user" | "operator" }) {
  const router = useRouter()
  const [serverError, setServerError] = useState<string | null>(null)
  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", password: "", phone: "", district: "", farmName: "", role: initialRole },
  })

  const role = useWatch({ control, name: "role" })
  const password = useWatch({ control, name: "password" }) ?? ""
  const rules = [
    { label: "At least 6 characters", ok: password.length >= 6 },
    { label: "One lowercase letter", ok: /[a-z]/.test(password) },
    { label: "One uppercase letter", ok: /[A-Z]/.test(password) },
  ]

  const onSubmit = async (values: RegisterValues) => {
    setServerError(null)
    try {
      const { data, error } = await signUp.email({
        name: values.name.trim(),
        email: values.email.trim(),
        password: values.password,
        role: values.role,
        phone: values.phone.trim(),
        district: values.district || undefined,
        farmName: values.role === "operator" ? values.farmName?.trim() : undefined,
      })
      if (error) {
        const message = error.message ?? "Could not create your account. Please try again."
        setServerError(message)
        toast.error(message)
        return
      }
      toast.success("Account created — welcome to KrishiHaat")
      const createdRole = (data?.user as { role?: string } | undefined)?.role ?? values.role
      router.push(dashboardPath(createdRole))
      router.refresh()
    } catch {
      const message = "Could not create your account. Please try again."
      setServerError(message)
      toast.error(message)
    }
  }

  return (
    <form onSubmit={(e) => void handleSubmit(onSubmit)(e)} noValidate className="grid gap-4" aria-label="Create your account">
      <Logo className="mb-1" />
      <h1 className="text-[30px] leading-tight font-semibold tracking-tight">Create your account</h1>

      <Field data-invalid={!!errors.role}>
        <FieldLabel id="account-type-label">Account type</FieldLabel>
        <div role="group" aria-labelledby="account-type-label" className="grid grid-cols-2 gap-1 rounded-[10px] bg-muted p-1">
          {ROLE_OPTIONS.map((option) => {
            const active = role === option.value
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={active}
                onClick={() => setValue("role", option.value, { shouldDirty: true, shouldValidate: true })}
                className={cn(
                  "flex h-[52px] flex-col items-start justify-center rounded-[7px] px-3.5 text-left text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground",
                  active && "bg-background text-foreground shadow-xs ring-1 ring-border",
                )}
              >
                {option.label}
                <small className="text-xs font-normal text-muted-foreground">{option.hint}</small>
              </button>
            )
          })}
        </div>
        <FieldError errors={errors.role ? [errors.role] : []} />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field data-invalid={!!errors.name} className="sm:col-span-2">
          <FieldLabel htmlFor="register-name">Full name</FieldLabel>
          <Input id="register-name" autoComplete="name" placeholder="Abdul Karim" className="h-10" aria-invalid={!!errors.name} {...register("name")} />
          <FieldError errors={errors.name ? [errors.name] : []} />
        </Field>

        {role === "operator" && (
          <Field data-invalid={!!errors.farmName} className="sm:col-span-2">
            <FieldLabel htmlFor="register-farm">Farm or group name</FieldLabel>
            <Input
              id="register-farm"
              autoComplete="organization"
              placeholder="Barind Mango Growers"
              className="h-10"
              aria-invalid={!!errors.farmName}
              aria-describedby="register-farm-hint"
              {...register("farmName")}
            />
            <p id="register-farm-hint" className="text-xs text-muted-foreground">
              Shown on every batch you post.
            </p>
            <FieldError errors={errors.farmName ? [errors.farmName] : []} />
          </Field>
        )}

        <Field data-invalid={!!errors.email}>
          <FieldLabel htmlFor="register-email">Email</FieldLabel>
          <Input id="register-email" type="email" autoComplete="email" placeholder="you@example.com" className="h-10" aria-invalid={!!errors.email} {...register("email")} />
          <FieldError errors={errors.email ? [errors.email] : []} />
        </Field>

        <Field data-invalid={!!errors.phone}>
          <FieldLabel htmlFor="register-phone">Phone</FieldLabel>
          <Input id="register-phone" type="tel" autoComplete="tel" placeholder="01712-345678" className="h-10" aria-invalid={!!errors.phone} {...register("phone")} />
          <FieldError errors={errors.phone ? [errors.phone] : []} />
        </Field>

        <Controller
          control={control}
          name="district"
          render={({ field }) => (
            <Field data-invalid={!!errors.district}>
              <FieldLabel htmlFor="register-district">District</FieldLabel>
              <Select value={field.value} onValueChange={(v) => field.onChange(v ?? "")}>
                <SelectTrigger id="register-district" className="h-10 w-full" aria-invalid={!!errors.district} aria-label="District">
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

        <Field data-invalid={!!errors.password}>
          <FieldLabel htmlFor="register-password">Password</FieldLabel>
          <Input
            id="register-password"
            type="password"
            autoComplete="new-password"
            placeholder="Choose a password"
            className="h-10"
            aria-invalid={!!errors.password}
            aria-describedby="pw-rules"
            {...register("password")}
          />
          <FieldError errors={errors.password ? [errors.password] : []} />
        </Field>

        <ul id="pw-rules" aria-label="Password rules" className="grid gap-1 text-[13px] sm:col-span-2">
          {rules.map((rule) => (
            <li key={rule.label} className={cn("flex items-center gap-1.5", rule.ok ? "text-primary" : "text-muted-foreground")}>
              {rule.ok ? <Check className="size-3.5 shrink-0" aria-hidden /> : <X className="size-3.5 shrink-0" aria-hidden />}
              {rule.label}
            </li>
          ))}
        </ul>
      </div>

      {role === "operator" && (
        <div className="flex items-start gap-3 rounded-xl border border-primary/25 bg-brand-tint p-4">
          <ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
          <p className="text-sm text-foreground/80">
            Farmer groups can post batches after an admin verifies the account, usually within a day.
          </p>
        </div>
      )}

      {serverError && (
        <p role="alert" className="rounded-[10px] border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-sm font-medium text-destructive">
          {serverError}
        </p>
      )}

      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="animate-spin" aria-hidden /> Creating account…
          </>
        ) : (
          "Create account"
        )}
      </Button>

      <GoogleButton label="Sign up with Google" callbackURL="/dashboard" />

      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-primary underline-offset-4 hover:underline">
          Log in
        </Link>
      </p>
    </form>
  )
}
