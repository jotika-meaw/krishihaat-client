import { X } from "lucide-react"
import Link from "next/link"
import { ReceiptCard } from "@/components/payments/receipt-card"
import { buttonVariants } from "@/components/ui/button"
import { publicGet } from "@/lib/api"
import type { Batch } from "@/types"

type SearchParams = Promise<Record<string, string | string[] | undefined>>
const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v)

export default async function PaymentCancelPage({ searchParams }: { searchParams: SearchParams }) {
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
      variant="cancelled"
      icon={<X />}
      title="You cancelled the payment"
      description="Nothing was charged and no kilos were held. The batch is still open if you change your mind."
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
