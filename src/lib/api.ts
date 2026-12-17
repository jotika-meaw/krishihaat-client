import type { PageMeta } from "@/types"

export const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5050").replace(/\/$/, "")

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public errors?: { path: string; message: string }[],
  ) {
    super(message)
  }
}

type Query = Record<string, string | number | boolean | undefined | null>
type Options = Omit<RequestInit, "body"> & { body?: unknown; query?: Query; token?: string | null }

export const toQuery = (q?: Query) => {
  const p = new URLSearchParams()
  Object.entries(q ?? {}).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== "") p.set(k, String(v))
  })
  const s = p.toString()
  return s ? `?${s}` : ""
}

/** Calls the Express API. Returns `{ data, meta }`; throws ApiError with the server's message on failure. */
export async function api<T>(path: string, { body, query, token, headers, ...init }: Options = {}) {
  const res = await fetch(`${API_URL}/api${path}${toQuery(query)}`, {
    ...init,
    headers: {
      ...(body !== undefined ? { "content-type": "application/json" } : {}),
      ...(token ? { authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })
  const json = (await res.json().catch(() => ({}))) as { message?: string; data?: T; meta?: PageMeta; errors?: { path: string; message: string }[] }
  if (!res.ok) throw new ApiError(res.status, json.message ?? `Request failed (${res.status})`, json.errors)
  return { data: json.data as T, meta: json.meta }
}

/** Public reads from server components; refreshed every 60 s. Returns null instead of throwing (e.g. API down). */
export async function publicGet<T>(path: string, query?: Query, revalidate = 60) {
  try {
    return await api<T>(path, { query, next: { revalidate } })
  } catch {
    return null
  }
}
