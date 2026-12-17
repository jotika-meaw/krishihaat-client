import { notFound } from "next/navigation"
import { api } from "@/lib/api"
import type { Batch } from "@/types"

/**
 * Checks the batch exists before the page streams behind its loading skeleton,
 * so a missing batch still gets a real 404 status (handled by ../not-found.tsx).
 * The page's own fetch of the same URL is deduplicated by Next.js.
 */
export default async function BatchLayout({ children, params }: { children: React.ReactNode; params: Promise<{ id: string }> }) {
  const { id } = await params
  try {
    await api<Batch>(`/batches/${id}`, { next: { revalidate: 60 } })
  } catch {
    notFound()
  }
  return children
}
