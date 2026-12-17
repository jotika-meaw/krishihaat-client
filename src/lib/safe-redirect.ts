export function safeRedirect(value: string | null | undefined, fallback: string): string {
  if (!value) return fallback
  if (!value.startsWith("/") || value.startsWith("//") || value.startsWith("/\\")) return fallback
  if (value.includes("\\")) return fallback
  if (/[\u0000-\u001F\u007F]/.test(value)) return fallback
  try {
    return new URL(value, "http://x").origin === "http://x" ? value : fallback
  } catch {
    return fallback
  }
}
