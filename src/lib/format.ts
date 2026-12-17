/** ৳ with Bangladeshi digit grouping, e.g. ৳1,51,800 */
export const tk = (n: number) => "৳" + Math.round(n).toLocaleString("en-IN")
export const kg = (n: number) => `${n.toLocaleString("en-IN")} kg`

export const formatDate = (d: string | Date) =>
  new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })

export const shortDate = (d: string | Date) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short" })

/** Whole days from now until the date (negative when past). */
export const daysUntil = (d: string | Date) => Math.ceil((new Date(d).getTime() - Date.now()) / 86_400_000)

export const initials = (name?: string | null) =>
  (name ?? "?").split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0]!.toUpperCase()).join("")
