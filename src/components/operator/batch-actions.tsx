"use client"

import { Check, Loader2, Pencil, Trash2, Truck } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { toast } from "sonner"
import { BatchForm, type BatchFormValues } from "@/components/operator/batch-form"
import { ConfirmDialog } from "@/components/shared/confirm-dialog"
import { Button, buttonVariants } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { authApi } from "@/lib/use-api"
import type { Batch, Crop, Order } from "@/types"

const soldOf = (b: Batch) => b.soldKg ?? b.totalKg - b.availableKg

/** Batch actions: view orders, edit (dialog), dispatch / deliver, cancel (with refund warning), delete. */
export function BatchActions({
  batch,
  crops = [],
  onChanged,
  variant = "table",
  compact = false,
  paidOrdersCount,
}: {
  batch: Batch
  crops?: Crop[]
  onChanged: () => void
  variant?: "table" | "page"
  /** Overview rows: only the View orders link. */
  compact?: boolean
  /** Paid orders on this batch; fetched on demand when not given (cancel warning). */
  paidOrdersCount?: number
}) {
  const [editOpen, setEditOpen] = useState(false)
  const [cancelOpen, setCancelOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [cancelPaid, setCancelPaid] = useState<number | null>(null)
  const [busy, setBusy] = useState<string | null>(null)

  const size = variant === "page" ? "sm" : "xs"
  const working = busy !== null

  const patchStatus = async (status: "dispatched" | "delivered" | "cancelled") => {
    setBusy(status)
    try {
      await authApi(`/batches/${batch._id}/status`, { method: "PATCH", body: { status } })
      if (status === "dispatched") toast.success("Batch marked dispatched", { description: "Buyers will see the new status." })
      else if (status === "delivered") toast.success("Batch marked delivered", { description: "Buyers will see the new status." })
      else toast.success("Batch cancelled", { description: "Paid orders are now marked refund pending." })
      onChanged()
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not update the batch.")
    } finally {
      setBusy(null)
    }
  }

  const openCancel = async () => {
    if (paidOrdersCount !== undefined) {
      setCancelPaid(paidOrdersCount)
      setCancelOpen(true)
      return
    }
    setBusy("cancel-count")
    try {
      const { data } = await authApi<{ orders: Order[] }>(`/batches/${batch._id}/orders`)
      setCancelPaid(data.orders.filter((o) => o.paymentStatus === "paid").length)
      setCancelOpen(true)
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not load this batch's orders.")
    } finally {
      setBusy(null)
    }
  }

  const remove = async () => {
    setBusy("delete")
    try {
      await authApi(`/batches/${batch._id}`, { method: "DELETE" })
      toast.success("Batch deleted")
      onChanged()
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not delete the batch.")
    } finally {
      setBusy(null)
    }
  }

  const saveEdit = async (values: BatchFormValues) => {
    await authApi(`/batches/${batch._id}`, {
      method: "PATCH",
      body: { ...values, harvestDate: new Date(`${values.harvestDate}T00:00:00`).toISOString() },
    })
    toast.success("Batch updated")
    setEditOpen(false)
    onChanged()
  }

  const fetchingCount = busy === "cancel-count"

  if (compact) {
    return (
      <Link href={`/dashboard/operator/my-batches/${batch._id}`} className={buttonVariants({ variant: "outline", size: "xs" })}>
        View orders
      </Link>
    )
  }

  return (
    <>
      <div className={variant === "page" ? "flex flex-wrap items-center gap-2" : "flex flex-wrap items-center justify-end gap-1.5"}>
        {variant === "table" && (
          <Link href={`/dashboard/operator/my-batches/${batch._id}`} className={buttonVariants({ variant: "outline", size })}>
            View orders
          </Link>
        )}

        {batch.status === "open" && (
          <>
            {variant === "table" && (
              <Button variant="outline" size={size} onClick={() => setEditOpen(true)} disabled={working}>
                <Pencil /> Edit
              </Button>
            )}
            <Button size={size} onClick={() => void patchStatus("dispatched")} disabled={working}>
              {busy === "dispatched" ? <Loader2 className="animate-spin" /> : <Truck />}
              Mark dispatched
            </Button>
            <Button variant="ghost" size={size} className="text-destructive hover:text-destructive" onClick={() => void openCancel()} disabled={working}>
              {fetchingCount && <Loader2 className="animate-spin" />}
              Cancel batch
            </Button>
            {variant === "table" && (
              <Button
                variant="ghost"
                size="icon-sm"
                className="text-destructive hover:text-destructive"
                aria-label={`Delete ${batch.title}`}
                title="Delete batch"
                onClick={() => setDeleteOpen(true)}
                disabled={working}
              >
                <Trash2 />
              </Button>
            )}
          </>
        )}

        {batch.status === "dispatched" && (
          <Button size={size} onClick={() => void patchStatus("delivered")} disabled={working}>
            {busy === "delivered" ? <Loader2 className="animate-spin" /> : <Check />}
            Mark delivered
          </Button>
        )}
      </div>

      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-3xl">
          <DialogHeader>
            <DialogTitle>Edit batch</DialogTitle>
            <DialogDescription>{batch.title}</DialogDescription>
          </DialogHeader>
          <BatchForm
            crops={crops}
            initial={batch}
            soldKg={soldOf(batch)}
            submitLabel="Save changes"
            onSubmit={saveEdit}
            onCancel={() => setEditOpen(false)}
          />
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={cancelOpen}
        onOpenChange={setCancelOpen}
        title="Cancel this batch?"
        description={
          <>
            {batch.title} has <b>{cancelPaid ?? 0} paid orders ({soldOf(batch).toLocaleString("en-IN")} kg)</b>. Cancelling marks every one of them{" "}
            <b>Refund pending</b>, and buyers are told straight away. This can&apos;t be undone.
          </>
        }
        confirmLabel="Cancel batch and refund"
        cancelLabel="Keep batch"
        onConfirm={() => patchStatus("cancelled")}
      />

      <ConfirmDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title="Delete this batch?"
        description={
          <>
            This removes <b>{batch.title}</b> for good. A batch with confirmed orders can&apos;t be deleted — cancel it instead so buyers are refunded.
          </>
        }
        confirmLabel="Delete batch"
        cancelLabel="Keep batch"
        onConfirm={remove}
      />
    </>
  )
}
