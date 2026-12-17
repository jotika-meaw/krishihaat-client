"use client"

import { inferAdditionalFields, jwtClient } from "better-auth/client/plugins"
import { createAuthClient } from "better-auth/react"
import type { auth } from "./auth"

export const authClient = createAuthClient({
  plugins: [inferAdditionalFields<typeof auth>(), jwtClient()],
})

export const { signIn, signUp, signOut, useSession } = authClient

let cached: { token: string; exp: number } | null = null

/** Short-lived JWT for the Express API (Authorization: Bearer). Cached until a minute before expiry. */
export async function getApiToken(): Promise<string | null> {
  if (cached && cached.exp - 60_000 > Date.now()) return cached.token
  const { data } = await authClient.token()
  if (!data?.token) return null
  const payload = JSON.parse(atob(data.token.split(".")[1])) as { exp: number }
  cached = { token: data.token, exp: payload.exp * 1000 }
  return data.token
}

export const clearApiToken = () => {
  cached = null
}
