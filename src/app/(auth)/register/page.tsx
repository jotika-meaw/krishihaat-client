import { AuthShell } from "@/components/auth/auth-shell"
import { RegisterForm } from "@/components/auth/register-form"

export default async function RegisterPage({ searchParams }: { searchParams: Promise<{ role?: string | string[] }> }) {
  const params = await searchParams
  const raw = Array.isArray(params.role) ? params.role[0] : params.role
  const initialRole = raw === "operator" ? "operator" : "user"

  return (
    <AuthShell
      image="/images/farmer-of-bangladesh.jpg"
      quote="Set your price. Know your demand before harvest."
      caption="A farmer in his field, Bangladesh"
    >
      <RegisterForm initialRole={initialRole} />
    </AuthShell>
  )
}
