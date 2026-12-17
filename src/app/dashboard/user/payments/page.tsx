"use client"

import Link from "next/link"
import { PaymentTable } from "@/components/buyer/payment-table"
import { buttonVariants } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { EmptyState } from "@/components/shared/empty-state"
import { PageHeader } from "@/components/shared/page-header"
import { tk } from "@/lib/format"
import { GATEWAY_NAME, PAY_METHODS } from "@/lib/payment-gateway"
import { useAuthQuery } from "@/lib/use-api"
import type { Payment } from "@/types"

export default function PaymentHistoryPage() {
  const { data: payments, loading, error, reload } = useAuthQuery<Payment[]>("/payments/my")
  const list = payments ?? []
  const validTotal = list.filter((p) => p.status === "VALID").reduce((sum, p) => sum + p.amount, 0)

  return (
    <>
      <PageHeader
        title="Payment history"
        description={`Every attempt to pay through ${GATEWAY_NAME}, including the ones that did not go through.`}
      />

      <section className="overflow-hidden rounded-[12px] border bg-card shadow-xs" aria-label="Payment history">
        {loading && !payments ? (
          <div className="space-y-3 p-4" aria-busy="true" aria-label="Loading payment history">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-14 w-full" />
            <Skeleton className="h-14 w-full" />
            <Skeleton className="h-14 w-full" />
          </div>
        ) : error && !payments ? (
          <EmptyState
            title="We couldn't load your payments"
            description={error}
            action={
              <button type="button" onClick={() => void reload()} className={buttonVariants({ variant: "outline", size: "sm" })}>
                Try again
              </button>
            }
          />
        ) : list.length > 0 ? (
          <>
            <PaymentTable payments={list} />
            <div className="flex flex-wrap items-center justify-between gap-2 border-t px-5 py-3 text-[13px] text-muted-foreground">
              <span>
                {list.length} {list.length === 1 ? "record" : "records"}
              </span>
              <span className="tabular-nums">
                Paid in total: <b className="font-semibold text-foreground">{tk(validTotal)}</b>
              </span>
            </div>
          </>
        ) : (
          <EmptyState
            title="No payments yet"
            description={`When you pay for a pre-order through ${GATEWAY_NAME} with ${PAY_METHODS}, it will appear here.`}
            action={
              <Link href="/batches" className={buttonVariants()}>
                Browse harvests
              </Link>
            }
          />
        )}
      </section>
    </>
  )
}
