/** True for Bangladeshi numbers like 01712-345678, 01712345678 or +8801712345678. */
export function isBdPhone(value: string) {
  const cleaned = value.replace(/[\s-]/g, "")
  return /^(\+880|880|0)1[3-9]\d{8}$/.test(cleaned)
}
