"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { CircleAlert, Loader2 } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod"
import { Logo } from "@/components/layout/logo"
import { GoogleButton } from "@/components/auth/google-button"
import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { signIn } from "@/lib/auth-client"
import { dashboardPath } from "@/lib/constants"
import { safeRedirect } from "@/lib/safe-redirect"

const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter a valid email address"),
  password: z.string().min(1, "Password is required"),
})

type LoginValues = z.infer<typeof loginSchema>

type SignInErrorLike = {
  status?: number | string
  statusText?: string
  message?: string | null
  code?: string | null
}

function loginErrorMessage(error: unknown): string {
  const err = (typeof error === "object" && error !== null ? error : {}) as SignInErrorLike
  const status = typeof err.status === "string" ? Number(err.status) : err.status
  const code = err.code ?? ""
  const codeUpper = code.toUpperCase()
  const message = (typeof error === "string" ? error : err.message) ?? ""
  const statusText = err.statusText ?? ""
  const combined = `${code} ${message} ${statusText}`.toLowerCase().replace(/[_-]+/g, " ")
  if (
    status === 429 ||
    codeUpper.includes("TOO_MANY") ||
    codeUpper.includes("RATE_LIMIT") ||
    statusText.toLowerCase().includes("too many requests") ||
    combined.includes("rate limit")
  ) {
    return "Too many attempts. Please wait a minute and try again."
  }
  if (
    status === 401 ||
    codeUpper.includes("INVALID_EMAIL_OR_PASSWORD") ||
    codeUpper.includes("INVALID_CREDENTIAL") ||
    codeUpper.includes("INVALID_EMAIL") ||
    codeUpper.includes("INVALID_PASSWORD") ||
    codeUpper.includes("UNAUTHORIZED") ||
    /invalid (email|credential|password)|incorrect (email|password|credentials)|wrong password/.test(combined)
  ) {
    return "Email or password is incorrect"
  }
  if (message) return message
  if (statusText) return statusText
  return "Could not log in. Please try again."
}

export function LoginForm({ redirectTo }: { redirectTo?: string }) {
  const router = useRouter()
  const [serverError, setServerError] = useState<string | null>(null)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({ resolver: zodResolver(loginSchema), defaultValues: { email: "", password: "" } })

  const onSubmit = async (values: LoginValues) => {
    setServerError(null)
    try {
      const { data, error } = await signIn.email({ email: values.email, password: values.password })
      if (error) {
        const message = loginErrorMessage(error)
        setServerError(message)
        toast.error(message)
        return
      }
      toast.success("Welcome back")
      const role = (data?.user as { role?: string } | undefined)?.role
      router.push(safeRedirect(redirectTo, dashboardPath(role)))
      router.refresh()
    } catch (error) {
      const message = loginErrorMessage(error)
      setServerError(message)
      toast.error(message)
    }
  }

  return (
    <form onSubmit={(e) => void handleSubmit(onSubmit)(e)} noValidate className="grid gap-4" aria-label="Log in">
      <Logo className="mb-1" />
      <div>
        <h1 className="text-[30px] leading-tight font-semibold tracking-tight">Welcome back</h1>
        <p className="mt-1.5 text-muted-foreground">Log in to pre-order, track deliveries or manage your batches.</p>
      </div>

      <GoogleButton label="Continue with Google" callbackURL={safeRedirect(redirectTo, "/dashboard")} />

      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 text-xs text-muted-foreground" aria-hidden="true">
        <span className="h-px bg-border" />
        <span>or with email</span>
        <span className="h-px bg-border" />
      </div>

      <Field data-invalid={!!errors.email}>
        <FieldLabel htmlFor="login-email">Email</FieldLabel>
        <Input
          id="login-email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          className="h-10"
          aria-invalid={!!errors.email}
          {...register("email")}
        />
        <FieldError errors={errors.email ? [errors.email] : []} />
      </Field>

      <Field data-invalid={!!errors.password || !!serverError}>
        <FieldLabel htmlFor="login-password">Password</FieldLabel>
        <Input
          id="login-password"
          type="password"
          autoComplete="current-password"
          placeholder="Your password"
          className="h-10"
          aria-invalid={!!errors.password || !!serverError}
          {...register("password")}
        />
        <FieldError errors={errors.password ? [errors.password] : []} />
        {serverError && !errors.password && (
          <p role="alert" className="flex items-center gap-1.5 text-[13px] font-medium text-destructive">
            <CircleAlert className="size-4 shrink-0" aria-hidden /> {serverError}
          </p>
        )}
      </Field>

      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="animate-spin" aria-hidden /> Logging in…
          </>
        ) : (
          "Log in"
        )}
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        New to KrishiHaat?{" "}
        <Link href="/register" className="font-medium text-primary underline-offset-4 hover:underline">
          Create an account
        </Link>
      </p>
    </form>
  )
}
