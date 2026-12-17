import type { Metadata } from "next"
import { Geist, Hind_Siliguri } from "next/font/google"
import { Providers } from "@/components/providers"
import "./globals.css"

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] })
// Bangla text and the ৳ sign fall back to Hind Siliguri.
const hind = Hind_Siliguri({ variable: "--font-hind", subsets: ["bengali"], weight: ["400", "500", "600"] })

export const metadata: Metadata = {
  title: { default: "KrishiHaat · Pre-order the harvest", template: "%s · KrishiHaat" },
  description:
    "Pre-order this season's harvest straight from verified farmer groups in Bangladesh. Pay securely now, delivered after harvest.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${hind.variable} h-full`} suppressHydrationWarning>
      <body className="flex min-h-full flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
