import { AuthShell } from "@/components/auth/auth-shell"
import { LoginForm } from "@/components/auth/login-form"
import { safeRedirect } from "@/lib/safe-redirect"

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ redirect?: string | string[] }> }) {
  const params = await searchParams
  const raw = Array.isArray(params.redirect) ? params.redirect[0] : params.redirect
  // Only allow same-site paths as the post-login destination. An empty fallback
  // preserves LoginForm's role-based dashboard default when there is no valid target.
  const redirectTo = safeRedirect(raw, "") || undefined

  return (
    <AuthShell
      image="/images/traditional-hand-sickles-kachhi-on-harvested-rice.jpg"
      quote="The farmer is paid before the sickle comes out."
      caption="Kachhi sickles on cut paddy straw"
    >
      <LoginForm redirectTo={redirectTo} />
    </AuthShell>
  )
}
