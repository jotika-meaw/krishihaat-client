import Image from "next/image"
import Link from "next/link"
import { StatusBadge } from "@/components/shared/status-badge"
import { formatDate, tk } from "@/lib/format"
import type { Order } from "@/types"

function OrderThumb({ order }: { order: Order }) {
  return (
    <span className="relative block size-11 shrink-0 overflow-hidden rounded-lg bg-muted">
      {order.image ? (
        <Image src={order.image} alt="" fill sizes="44px" className="object-cover" />
      ) : (
        <span className="grid size-full place-items-center text-xs font-semibold text-muted-foreground">{order.cropName.slice(0, 1)}</span>
      )}
    </span>
  )
}

/** Orders as a desktop table and as cards on phones (design `userOrders`). */
export function OrderTable({ orders }: { orders: Order[] }) {
  return (
    <>
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-[680px] text-sm">
          <thead>
            <tr className="border-b bg-surface text-left">
              <th scope="col" className="px-4 py-2.5 text-[12.5px] font-medium whitespace-nowrap text-muted-foreground">Batch</th>
              <th scope="col" className="px-4 py-2.5 text-right text-[12.5px] font-medium whitespace-nowrap text-muted-foreground">Kg</th>
              <th scope="col" className="px-4 py-2.5 text-right text-[12.5px] font-medium whitespace-nowrap text-muted-foreground">Total</th>
              <th scope="col" className="px-4 py-2.5 text-[12.5px] font-medium whitespace-nowrap text-muted-foreground">Harvest</th>
              <th scope="col" className="px-4 py-2.5 text-[12.5px] font-medium whitespace-nowrap text-muted-foreground">Order</th>
              <th scope="col" className="px-4 py-2.5 text-[12.5px] font-medium whitespace-nowrap text-muted-foreground">Payment</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order._id} className="border-b last:border-b-0 hover:bg-surface">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <OrderThumb order={order} />
                    <div className="min-w-0">
                      <Link href={`/batches/${order.batchId}`} className="block font-medium hover:text-primary hover:underline hover:underline-offset-4">
                        {order.batchTitle}
                      </Link>
                      <span className="block text-xs text-muted-foreground">{order.farmName}</span>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-right tabular-nums">{order.quantityKg}</td>
                <td className="px-4 py-3 text-right font-medium tabular-nums">{tk(order.totalAmount)}</td>
                <td className="px-4 py-3 whitespace-nowrap tabular-nums">{formatDate(order.harvestDate)}</td>
                <td className="px-4 py-3"><StatusBadge status={order.status} /></td>
                <td className="px-4 py-3"><StatusBadge status={order.paymentStatus} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-2.5 p-3 md:hidden">
        {orders.map((order) => (
          <article key={order._id} className="grid gap-3 rounded-[14px] border bg-card p-3 shadow-xs">
            <div className="grid grid-cols-[56px_1fr] gap-3">
              <span className="relative block size-14 overflow-hidden rounded-[10px] bg-muted">
                {order.image ? (
                  <Image src={order.image} alt="" fill sizes="56px" className="object-cover" />
                ) : (
                  <span className="grid size-full place-items-center text-sm font-semibold text-muted-foreground">{order.cropName.slice(0, 1)}</span>
                )}
              </span>
              <div className="min-w-0">
                <Link href={`/batches/${order.batchId}`} className="block text-[14.5px] leading-snug font-semibold hover:text-primary hover:underline hover:underline-offset-4">
                  {order.batchTitle}
                </Link>
                <span className="mt-0.5 block text-xs text-muted-foreground">
                  {order.farmName} · harvest {formatDate(order.harvestDate)}
                </span>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-[13.5px] tabular-nums">
              <span>
                {order.quantityKg} kg · <b className="font-semibold">{tk(order.totalAmount)}</b>
              </span>
              <span className="flex flex-wrap gap-1.5">
                <StatusBadge status={order.status} />
                <StatusBadge status={order.paymentStatus} />
              </span>
            </div>
          </article>
        ))}
      </div>
    </>
  )
}
