"use client"

import { Loader2, Pencil, Plus, Trash2 } from "lucide-react"
import Image from "next/image"
import { useState } from "react"
import { toast } from "sonner"
import { CropFormDialog, type CropFormValues } from "@/components/admin/crop-form-dialog"
import { FilterTabs } from "@/components/dashboard/filter-tabs"
import { Panel } from "@/components/dashboard/panel"
import { ConfirmDialog } from "@/components/shared/confirm-dialog"
import { EmptyState } from "@/components/shared/empty-state"
import { PageHeader } from "@/components/shared/page-header"
import { StatusBadge } from "@/components/shared/status-badge"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { authApi, useAuthQuery } from "@/lib/use-api"
import type { Crop } from "@/types"

export default function AdminCropsPage() {
  const q = useAuthQuery<Crop[]>("/crops")
  const crops = q.data ?? []
  const [filter, setFilter] = useState("all")
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editing, setEditing] = useState<Crop | null>(null)
  const [deleting, setDeleting] = useState<Crop | null>(null)
  const [busyId, setBusyId] = useState<string | null>(null)

  const activeCount = crops.filter((c) => c.isActive).length
  const visible = crops.filter((c) => filter === "all" || (filter === "active" ? c.isActive : !c.isActive))

  const saveCrop = async (values: CropFormValues) => {
    if (editing) {
      await authApi(`/crops/${editing._id}`, { method: "PATCH", body: values })
      toast.success("Crop updated")
    } else {
      await authApi("/crops", { method: "POST", body: values })
      toast.success("Crop added", { description: "Farmer groups can now post batches with it." })
    }
    await q.reload()
  }

  const toggleActive = async (crop: Crop) => {
    setBusyId(crop._id)
    try {
      await authApi(`/crops/${crop._id}`, {
        method: "PATCH",
        body: { name: crop.name, category: crop.category, image: crop.image, season: crop.season, description: crop.description, isActive: !crop.isActive },
      })
      toast.success(crop.isActive ? `${crop.name} deactivated` : `${crop.name} activated`)
      await q.reload()
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not update this crop.")
    } finally {
      setBusyId(null)
    }
  }

  const removeCrop = async () => {
    if (!deleting) return
    try {
      await authApi(`/crops/${deleting._id}`, { method: "DELETE" })
      toast.success(`${deleting.name} deleted`)
      setDeleting(null)
      await q.reload()
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not delete this crop.")
    }
  }

  const actions = (crop: Crop) => (
    <div className="flex flex-wrap items-center justify-end gap-1.5">
      <Button
        variant="outline"
        size="xs"
        onClick={() => {
          setEditing(crop)
          setDialogOpen(true)
        }}
      >
        <Pencil /> Edit
      </Button>
      <Button variant="outline" size="xs" onClick={() => void toggleActive(crop)} disabled={busyId === crop._id}>
        {busyId === crop._id ? <Loader2 className="animate-spin" /> : null}
        {crop.isActive ? "Deactivate" : "Activate"}
      </Button>
      <Button
        variant="ghost"
        size="icon-sm"
        className="text-destructive hover:text-destructive"
        aria-label={`Delete ${crop.name}`}
        title="Delete crop"
        onClick={() => setDeleting(crop)}
      >
        <Trash2 />
      </Button>
    </div>
  )

  return (
    <div className="space-y-6">
      <PageHeader
        title="Crops"
        description="The master list farmer groups create batches from. A crop used by a batch can be made inactive but not deleted."
        actions={
          <Button
            onClick={() => {
              setEditing(null)
              setDialogOpen(true)
            }}
          >
            <Plus /> Add crop
          </Button>
        }
      />

      <FilterTabs
        label="Filter crops"
        value={filter}
        onChange={setFilter}
        tabs={[
          { value: "all", label: "All", count: crops.length },
          { value: "active", label: "Active", count: activeCount },
          { value: "inactive", label: "Inactive", count: crops.length - activeCount },
        ]}
      />

      <Panel flush footer={crops.length > 0 ? <span>{crops.length} crops · {activeCount} active</span> : undefined}>
        {q.loading ? (
          <div className="space-y-3 p-5">
            {[0, 1, 2].map((i) => (
              <Skeleton key={i} className="h-14 w-full rounded-lg" />
            ))}
          </div>
        ) : visible.length === 0 ? (
          <EmptyState
            title={crops.length === 0 ? "No crops yet" : "Nothing here"}
            description={crops.length === 0 ? "Add the first crop farmer groups can post batches from." : "Try another filter."}
            action={
              crops.length === 0 ? (
                <Button
                  onClick={() => {
                    setEditing(null)
                    setDialogOpen(true)
                  }}
                >
                  <Plus /> Add crop
                </Button>
              ) : undefined
            }
          />
        ) : (
          <>
            <div className="hidden overflow-x-auto md:block">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Crop</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Season</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {visible.map((c) => (
                    <TableRow key={c._id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <span className="relative size-11 shrink-0 overflow-hidden rounded-lg bg-muted">
                            <Image src={c.image} alt="" fill sizes="44px" className="object-cover" />
                          </span>
                          <div className="min-w-0">
                            <p className="font-medium whitespace-normal">{c.name}</p>
                            <p className="max-w-64 truncate text-[13px] text-muted-foreground">{c.description}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{c.category}</TableCell>
                      <TableCell>{c.season}</TableCell>
                      <TableCell>
                        <StatusBadge status={c.isActive ? "active" : "inactive"} />
                      </TableCell>
                      <TableCell>{actions(c)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            <ul className="space-y-3 p-4 md:hidden">
              {visible.map((c) => (
                <li key={c._id} className="rounded-xl border bg-card p-4 shadow-xs">
                  <div className="flex items-start gap-3">
                    <span className="relative size-11 shrink-0 overflow-hidden rounded-lg bg-muted">
                      <Image src={c.image} alt="" fill sizes="44px" className="object-cover" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium">{c.name}</p>
                      <p className="text-[13px] text-muted-foreground">
                        {c.category} · {c.season}
                      </p>
                    </div>
                    <StatusBadge status={c.isActive ? "active" : "inactive"} />
                  </div>
                  <div className="mt-3 border-t pt-3 [&>div]:justify-start">{actions(c)}</div>
                </li>
              ))}
            </ul>
          </>
        )}
      </Panel>

      <CropFormDialog open={dialogOpen} onOpenChange={setDialogOpen} crop={editing} onSubmit={saveCrop} />

      <ConfirmDialog
        open={deleting !== null}
        onOpenChange={(open) => !open && setDeleting(null)}
        title={deleting ? `Delete ${deleting.name}?` : "Delete crop"}
        description="This permanently removes the crop from the master list. If a batch uses it, the server will refuse — make it inactive instead."
        confirmLabel="Delete crop"
        cancelLabel="Keep crop"
        onConfirm={removeCrop}
      />
    </div>
  )
}
