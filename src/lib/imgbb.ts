/** Uploads an image to ImgBB and returns its public URL. */
export async function uploadImage(file: File): Promise<string> {
  const key = process.env.NEXT_PUBLIC_IMGBB_API_KEY
  if (!key) throw new Error("Image upload is not configured. Paste an image URL instead.")
  if (!file.type.startsWith("image/")) throw new Error("Please choose an image file.")
  if (file.size > 5 * 1024 * 1024) throw new Error("Images must be 5 MB or smaller.")
  const body = new FormData()
  body.append("image", file)
  const res = await fetch(`https://api.imgbb.com/1/upload?key=${key}`, { method: "POST", body })
  const json = (await res.json().catch(() => null)) as { data?: { url?: string }; error?: { message?: string } } | null
  if (!res.ok || !json?.data?.url) throw new Error(json?.error?.message ?? "Upload failed. Try again.")
  return json.data.url
}
