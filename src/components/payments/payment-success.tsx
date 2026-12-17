"use client"

import { ArrowRight, Check, Undo2, X } from "lucide-react"
import Link from "next/link"
import { useEffect, useRef } from "react"
import { toast } from "sonner"
import { ReceiptCard } from "@/components/payments/receipt-card"
import { buttonVariants } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { formatDate, kg, tk } from "@/lib/format"
import { GATEWAY_NAME } from "@/lib/payment-gateway"
import { useAuthQuery } from "@/lib/use-api"
import type { Order } from "@/types"

type OrderWithMethod = Order & { cardType?: string; paymentMethod?: string; method?: string }

function LoadingReceipt() {
  return (
    <div className="bg-surface">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-center px-4 py-14 sm:px-6 lg:px-10 lg:py-24">
        <div className="grid w-full max-w-[480px] gap-4 rounded-[20px] border bg-card p-6 sm:p-8" aria-label="Loading your payment">
          <Skeleton className="size-14 rounded-full" />
          <Skeleton className="h-7 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <div className="grid gap-2 rounded-xl border p-3.5">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-4 w-4/6" />
            <Skeleton className="h-4 w-3/4" />
          </div>
          <div className="mt-1 flex gap-2">
            <Skeleton className="h-10 w-36 rounded-lg" />
            <Skeleton className="h-10 w-32 rounded-lg" />
          </div>
        </div>
      </div>
    </div>
  )
}

/** /payment/success — loads the order by transaction ID and shows its receipt. */
export function PaymentSuccess({ tranId, soldOut = false }: { tranId?: string; soldOut?: boolean }) {
  const { data: orderRaw, error, loading } = useAuthQuery<OrderWithMethod>(tranId ? `/orders/by-tran/${tranId}` : null)
  const order = orderRaw ?? undefined
  const toasted = useRef(false)

  const isRefund = soldOut || (!!order && order.status === "cancelled" && order.paymentStatus === "refund_pending")

  useEffect(() => {
    if (!order || toasted.current) return
    toasted.current = true
    if (isRefund) toast.info("Payment received — your refund is pending")
    else toast.success("Payment received")
  }, [order, isRefund])

  if (!tranId) {
    return (
      <ReceiptCard
        variant="failed"
        icon={<X />}
        title="Missing transaction ID"
        description="This page needs a transaction ID to show your receipt. Your order is still in your dashboard if the payment went through."
        lines={[]}
        actions={
          <>
            <Link href="/dashboard/user/orders" className={buttonVariants()}>
              Go to my orders
            </Link>
            <Link href="/batches" className={buttonVariants({ variant: "outline" })}>
              Keep browsing
            </Link>
          </>
        }
      />
    )
  }

  if (loading) return <LoadingReceipt />

  if (error || !order) {
    return (
      <ReceiptCard
        variant="failed"
        icon={<X />}
        title="We couldn't find that payment"
        description={`We couldn't load your order just now. If ${GATEWAY_NAME} confirmed the payment, it will appear in your orders in a moment.`}
        lines={[{ label: "Transaction ID", value: tranId }]}
        actions={
          <>
            <Link href="/dashboard/user/orders" className={buttonVariants()}>
              Go to my orders
            </Link>
            <Link href="/batches" className={buttonVariants({ variant: "outline" })}>
              Keep browsing
            </Link>
          </>
        }
      />
    )
  }

  const method = order.cardType ?? order.paymentMethod ?? order.method
  const lines: { label: string; value: React.ReactNode }[] = [
    { label: "Batch", value: order.batchTitle },
    { label: "Quantity", value: kg(order.quantityKg) },
    { label: "Amount paid", value: tk(order.totalAmount) },
    { label: "Transaction ID", value: order.tranId ?? tranId },
  ]
  if (isRefund) lines.push({ label: "Refund", value: "Pending, within 7 working days" })
  else if (method) lines.push({ label: "Paid with", value: method })

  if (isRefund) {
    return (
      <ReceiptCard
        variant="refund"
        icon={<Undo2 />}
        title="Paid, but the batch sold out"
        description="Another buyer's payment took the last kilos a moment before yours. Your order is cancelled and your full payment will be refunded."
        lines={lines}
        actions={
          <>
            <Link href="/dashboard/user/orders" className={buttonVariants()}>
              Go to my orders
            </Link>
            <Link
              href={order.cropName ? `/batches?search=${encodeURIComponent(order.cropName)}` : "/batches"}
              className={buttonVariants({ variant: "outline" })}
            >
              {order.cropName ? `Find another ${order.cropName} batch` : "Find another batch"}
            </Link>
          </>
        }
      />
    )
  }

  return (
    <ReceiptCard
      variant="success"
      icon={<Check />}
      title="Payment received"
      description={`Your ${kg(order.quantityKg)} of ${order.cropName} is reserved. We’ll tell you when it is dispatched after the ${formatDate(order.harvestDate)} harvest.`}
      lines={lines}
      actions={
        <>
          <Link href="/dashboard/user/orders" className={buttonVariants()}>
            Go to my orders
          </Link>
          <Link href="/batches" className={buttonVariants({ variant: "outline" })}>
            Keep browsing <ArrowRight />
          </Link>
        </>
      }
    />
  )
}
