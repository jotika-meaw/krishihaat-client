import "server-only"
import { betterAuth } from "better-auth"
import { mongodbAdapter } from "better-auth/adapters/mongodb"
import { nextCookies } from "better-auth/next-js"
import { jwt } from "better-auth/plugins"
import { MongoClient } from "mongodb"

// BetterAuth runs here, on the same origin as the pages, so its session cookie is first-party.
// The Express API trusts the short-lived JWT this issues (verified against /api/auth/jwks).
const client = new MongoClient(process.env.DATABASE_URL || "mongodb://localhost:27017/krishihaat")
const SELF_REGISTER_ROLES = ["user", "operator"] as const

export const auth = betterAuth({
  database: mongodbAdapter(client.db()),
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: process.env.BETTER_AUTH_URL,
  trustedOrigins: (process.env.BETTER_AUTH_TRUSTED_ORIGINS ?? process.env.BETTER_AUTH_URL ?? "")
    .split(",")
    .map((o) => o.trim())
    .filter(Boolean),
  emailAndPassword: { enabled: true, minPasswordLength: 6, autoSignIn: true },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    },
  },
  user: {
    additionalFields: {
      role: { type: "string", defaultValue: "user", input: true },
      phone: { type: "string", required: false, input: true },
      district: { type: "string", required: false, input: true },
      address: { type: "string", required: false, input: true },
      farmName: { type: "string", required: false, input: true },
      isVerified: { type: "boolean", defaultValue: false, input: false },
    },
  },
  databaseHooks: {
    user: {
      create: {
        // Admin can never be chosen at sign-up; anything but user/operator becomes user.
        before: async (user) => {
          const requested = (user as { role?: string }).role
          const role = SELF_REGISTER_ROLES.includes(requested as (typeof SELF_REGISTER_ROLES)[number]) ? requested : "user"
          return { data: { ...user, role, isVerified: false, farmName: role === "operator" ? (user as { farmName?: string }).farmName : undefined } }
        },
      },
      update: {
        // Profile changes go through the Express API; never let /update-user change these.
        before: async (user) => {
          const rest = { ...user } as Record<string, unknown>
          delete rest.role
          delete rest.isVerified
          delete rest.email
          return { data: rest }
        },
      },
    },
  },
  plugins: [
    jwt({
      jwt: {
        expirationTime: "1h",
        definePayload: ({ user }) => ({ email: user.email, name: user.name, role: (user as { role?: string }).role ?? "user" }),
      },
    }),
    nextCookies(),
  ],
})

export type Session = typeof auth.$Infer.Session
