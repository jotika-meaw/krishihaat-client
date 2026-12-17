import { X } from "lucide-react"
import Link from "next/link"
import { ReceiptCard } from "@/components/payments/receipt-card"
import { buttonVariants } from "@/components/ui/button"
import { publicGet } from "@/lib/api"
import type { Batch } from "@/types"

type SearchParams = Promise<Record<string, string | string[] | undefined>>
const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v)

export default async function PaymentFailPage({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams
  const tranId = first(sp.tranId)
  const batchId = first(sp.batchId)

  const batchResult = batchId ? await publicGet<Batch>(`/batches/${batchId}`) : null
  const batchTitle = batchResult?.data?.title

  const lines = [
    ...(batchTitle ? [{ label: "Batch", value: batchTitle }] : []),
    ...(tranId ? [{ label: "Transaction ID", value: tranId }] : []),
  ]

  return (
    <ReceiptCard
      variant="failed"
      icon={<X />}
      title="Payment didn’t go through"
      description="Nothing was charged. Your order is saved as failed; you can try again from the batch page."
      lines={lines}
      actions={
        <>
          <Link href={batchId ? `/batches/${batchId}` : "/batches"} className={buttonVariants()}>
            {batchId ? "Back to the batch" : "Browse harvests"}
          </Link>
          {batchId && (
            <Link href="/batches" className={buttonVariants({ variant: "outline" })}>
              Keep browsing
            </Link>
          )}
        </>
      }
    />
  )
}
