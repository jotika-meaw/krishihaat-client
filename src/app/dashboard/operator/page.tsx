"use client"

import { ArrowRight, Lock, Plus } from "lucide-react"
import Link from "next/link"
import { Panel } from "@/components/dashboard/panel"
import { VerifiedBanner } from "@/components/dashboard/verified-banner"
import { BatchTable } from "@/components/operator/batch-table"
import { EmptyState } from "@/components/shared/empty-state"
import { PageHeader } from "@/components/shared/page-header"
import { StatCard, StatGrid } from "@/components/shared/stat-card"
import { Button, buttonVariants } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { useSession } from "@/lib/auth-client"
import { useAuthQuery } from "@/lib/use-api"
import type { Batch } from "@/types"

type OperatorStats = { totalBatches: number; openBatches: number; totalKgSold: number; totalRevenue: number }

export default function OperatorOverviewPage() {
  const { data: session } = useSession()
  const user = session?.user
  const verified = user ? user.isVerified !== false : true

  const stats = useAuthQuery<OperatorStats>("/operator/stats")
  const batches = useAuthQuery<Batch[]>("/batches/mine/list")
  const latest = (batches.data ?? []).slice(0, 5)
  const s = stats.data

  return (
    <div className="space-y-6">
      {!verified && <VerifiedBanner />}

      <PageHeader
        title={
          verified
            ? (user?.farmName ?? user?.name ?? "Your farm")
            : `Welcome${user?.name ? `, ${user.name.split(" ")[0]}` : ""}`
        }
        description={
          verified
            ? s
              ? `${s.totalBatches} batch${s.totalBatches === 1 ? "" : "es"} this season. ${s.openBatches} taking orders now.`
              : "Your harvests, orders and revenue at a glance."
            : "While you wait, complete your profile so buyers know who you are."
        }
        actions={
          verified ? (
            <Link href="/dashboard/operator/add-batch" className={buttonVariants()}>
              <Plus /> Add batch
            </Link>
          ) : (
            <Button disabled>
              <Lock /> Add batch
            </Button>
          )
        }
      />

      <StatGrid>
        <StatCard label="Total batches" value={s?.totalBatches} hint={s ? "This season" : undefined} loading={stats.loading} />
        <StatCard label="Open batches" value={s?.openBatches} hint="Taking orders now" loading={stats.loading} />
        <StatCard label="Kg sold" value={s?.totalKgSold} unit="kg" hint="Across all batches" loading={stats.loading} />
        <StatCard label="Revenue" value={s?.totalRevenue} currency hint="From valid payments" loading={stats.loading} />
      </StatGrid>

      <Panel
        title="Your batches"
        flush
        action={
          <Link href="/dashboard/operator/my-batches" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
            Manage all <ArrowRight className="size-4" />
          </Link>
        }
      >
        {batches.loading ? (
          <div className="space-y-3 p-5">
            {[0, 1, 2].map((i) => (
              <Skeleton key={i} className="h-14 w-full rounded-lg" />
            ))}
          </div>
        ) : latest.length === 0 ? (
          <EmptyState
            title="No batches yet"
            description={
              verified
                ? "Post your first harvest: crop, district, harvest date, kilos and your price."
                : "Once you are verified, post your first harvest: crop, district, harvest date, kilos and your price."
            }
            action={
              verified ? (
                <Link href="/dashboard/operator/add-batch" className={buttonVariants({ variant: "outline" })}>
                  <Plus /> Post your first batch
                </Link>
              ) : (
                <Link href="/dashboard/profile" className={buttonVariants({ variant: "outline" })}>
                  Complete your profile
                </Link>
              )
            }
          />
        ) : (
          <BatchTable batches={latest} onChanged={() => void batches.reload()} compact />
        )}
      </Panel>
    </div>
  )
}
