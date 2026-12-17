import { StatusBadge } from "@/components/shared/status-badge"
import { formatDate, tk } from "@/lib/format"
import type { Payment } from "@/types"

const paymentTitle = (p: Payment) => p.batchTitle ?? p.cropName

/** Payment history as a desktop table and as cards on phones. */
export function PaymentTable({ payments }: { payments: Payment[] }) {
  return (
    <>
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-[680px] text-sm">
          <thead>
            <tr className="border-b bg-surface text-left">
              <th scope="col" className="px-4 py-2.5 text-[12.5px] font-medium whitespace-nowrap text-muted-foreground">Crop</th>
              <th scope="col" className="px-4 py-2.5 text-right text-[12.5px] font-medium whitespace-nowrap text-muted-foreground">Amount</th>
              <th scope="col" className="px-4 py-2.5 text-[12.5px] font-medium whitespace-nowrap text-muted-foreground">Transaction ID</th>
              <th scope="col" className="px-4 py-2.5 text-[12.5px] font-medium whitespace-nowrap text-muted-foreground">Method</th>
              <th scope="col" className="px-4 py-2.5 text-[12.5px] font-medium whitespace-nowrap text-muted-foreground">Status</th>
              <th scope="col" className="px-4 py-2.5 text-[12.5px] font-medium whitespace-nowrap text-muted-foreground">Date</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((payment) => (
              <tr key={payment._id} className="border-b last:border-b-0 hover:bg-surface">
                <td className="px-4 py-3">
                  <span className="block font-medium">{paymentTitle(payment)}</span>
                  {payment.batchTitle && payment.cropName && payment.batchTitle !== payment.cropName && (
                    <span className="block text-xs text-muted-foreground">{payment.cropName}</span>
                  )}
                </td>
                <td className="px-4 py-3 text-right font-medium tabular-nums">{tk(payment.amount)}</td>
                <td className="px-4 py-3 text-[13px] text-foreground/80 tabular-nums">{payment.tranId}</td>
                <td className="px-4 py-3">{payment.cardType ?? "—"}</td>
                <td className="px-4 py-3"><StatusBadge status={payment.status} /></td>
                <td className="px-4 py-3 whitespace-nowrap tabular-nums">{formatDate(payment.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-2.5 p-3 md:hidden">
        {payments.map((payment) => (
          <article key={payment._id} className="grid gap-3 rounded-[14px] border bg-card p-3.5 shadow-xs">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <strong className="block text-[14.5px] leading-snug font-semibold">{paymentTitle(payment)}</strong>
                <span className="mt-0.5 block text-xs text-muted-foreground">{formatDate(payment.createdAt)}</span>
              </div>
              <StatusBadge status={payment.status} className="shrink-0" />
            </div>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              <div>
                <dt className="text-xs text-muted-foreground">Amount</dt>
                <dd className="font-semibold tabular-nums">{tk(payment.amount)}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Method</dt>
                <dd>{payment.cardType ?? "—"}</dd>
              </div>
              <div className="col-span-2">
                <dt className="text-xs text-muted-foreground">Transaction ID</dt>
                <dd className="text-[13px] break-all text-foreground/80 tabular-nums">{payment.tranId}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </>
  )
}
