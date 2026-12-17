"use client"

import { useCallback, useEffect, useState } from "react"
import { toast } from "sonner"
import { api, ApiError } from "@/lib/api"
import { getApiToken } from "@/lib/auth-client"
import type { PageMeta } from "@/types"

/** Authenticated API call from client components (adds the BetterAuth JWT). */
export async function authApi<T>(path: string, opts: Parameters<typeof api>[1] = {}) {
  const token = await getApiToken()
  if (!token) throw new ApiError(401, "Please log in again.")
  return api<T>(path, { ...opts, token })
}

/** Loads protected data for dashboards. `reload()` refetches after a mutation. */
export function useAuthQuery<T>(path: string | null, query?: Record<string, string | number | undefined>) {
  const key = path ? path + JSON.stringify(query ?? {}) : null
  const [state, setState] = useState<{ key: string | null; data: T | null; meta?: PageMeta; error: string | null }>({
    key: null,
    data: null,
    error: null,
  })
  const [refreshing, setRefreshing] = useState(false)

  const fetchData = useCallback(async () => {
    if (!path) return
    try {
      const res = await authApi<T>(path, { query })
      setState({ key, data: res.data, meta: res.meta, error: null })
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Something went wrong"
      setState((s) => ({ ...s, key, error: msg }))
      toast.error(msg)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  useEffect(() => {
    // Fetch-on-mount: state is only set after the request resolves.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void fetchData()
  }, [fetchData])

  const reload = useCallback(async () => {
    setRefreshing(true)
    await fetchData()
    setRefreshing(false)
  }, [fetchData])

  return { data: state.data, meta: state.meta, error: state.error, loading: state.key !== key || refreshing, reload }
}
