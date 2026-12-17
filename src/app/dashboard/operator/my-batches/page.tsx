"use client"

import { Plus } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { FilterTabs } from "@/components/dashboard/filter-tabs"
import { Panel } from "@/components/dashboard/panel"
import { VerifiedBanner } from "@/components/dashboard/verified-banner"
import { BatchTable } from "@/components/operator/batch-table"
import { EmptyState } from "@/components/shared/empty-state"
import { PageHeader } from "@/components/shared/page-header"
import { Button, buttonVariants } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { useSession } from "@/lib/auth-client"
import { useAuthQuery } from "@/lib/use-api"
import type { Batch, Crop } from "@/types"

const TABS = [
  { value: "all", label: "All" },
  { value: "open", label: "Open" },
  { value: "dispatched", label: "Dispatched" },
  { value: "delivered", label: "Delivered" },
  { value: "cancelled", label: "Cancelled" },
]

export default function MyBatchesPage() {
  const { data: session } = useSession()
  const verified = session?.user ? session.user.isVerified !== false : true
  const [status, setStatus] = useState("all")

  const batches = useAuthQuery<Batch[]>("/batches/mine/list", status === "all" ? undefined : { status })
  const crops = useAuthQuery<Crop[]>("/crops", { active: "true" })
  const list = batches.data ?? []

  return (
    <div className="space-y-6">
      {!verified && <VerifiedBanner />}
      <PageHeader
        title="My batches"
        description="Edit a batch only while it is open. A batch with confirmed orders can be cancelled, not deleted."
        actions={
          verified ? (
            <Link href="/dashboard/operator/add-batch" className={buttonVariants()}>
              <Plus /> Add batch
            </Link>
          ) : (
            <Button disabled>
              <Plus /> Add batch
            </Button>
          )
        }
      />

      <FilterTabs tabs={TABS} value={status} onChange={setStatus} label="Filter batches by status" />

      <Panel flush footer={list.length > 0 ? <span>{list.length} batch{list.length === 1 ? "" : "es"}</span> : undefined}>
        {batches.loading ? (
          <div className="space-y-3 p-5">
            {[0, 1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-14 w-full rounded-lg" />
            ))}
          </div>
        ) : list.length === 0 ? (
          <EmptyState
            title={status === "all" ? "No batches yet" : "No batches here"}
            description={
              status === "all"
                ? "Post your first harvest: crop, district, harvest date, kilos and your price."
                : "Nothing with this status right now. Try another filter."
            }
            action={
              status === "all" && verified ? (
                <Link href="/dashboard/operator/add-batch" className={buttonVariants()}>
                  <Plus /> Add batch
                </Link>
              ) : undefined
            }
          />
        ) : (
          <BatchTable batches={list} crops={crops.data ?? []} onChanged={() => void batches.reload()} />
        )}
      </Panel>
    </div>
  )
}
