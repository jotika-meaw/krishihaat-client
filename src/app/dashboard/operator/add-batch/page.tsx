"use client"

import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { VerifiedBanner } from "@/components/dashboard/verified-banner"
import { BatchForm, type BatchFormValues } from "@/components/operator/batch-form"
import { EmptyState } from "@/components/shared/empty-state"
import { PageHeader } from "@/components/shared/page-header"
import { Skeleton } from "@/components/ui/skeleton"
import { useSession } from "@/lib/auth-client"
import { authApi, useAuthQuery } from "@/lib/use-api"
import type { Crop } from "@/types"

export default function AddBatchPage() {
  const router = useRouter()
  const { data: session, isPending } = useSession()
  const user = session?.user
  const verified = user?.isVerified !== false
  const crops = useAuthQuery<Crop[]>("/crops", { active: "true" })

  const create = async (values: BatchFormValues) => {
    const { data } = await authApi<{ _id: string }>("/batches", {
      method: "POST",
      body: { ...values, harvestDate: new Date(`${values.harvestDate}T00:00:00`).toISOString() },
    })
    toast.success("Batch published", { description: "It is now open for pre-orders." })
    router.push("/dashboard/operator/my-batches")
    void data
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Add a batch"
        description="One upcoming harvest of one crop. Buyers can order until the harvest date."
      />

      {isPending ? (
        <Skeleton className="h-96 w-full rounded-xl" />
      ) : !verified ? (
        <>
          <VerifiedBanner />
          <EmptyState
            title="Almost there"
            description="Farmer groups can post batches after an admin verifies the account, usually within a day. We'll let you know as soon as you're verified."
          />
        </>
      ) : crops.loading ? (
        <div className="grid items-start gap-6 xl:grid-cols-[1.55fr_1fr]">
          <Skeleton className="h-[720px] w-full rounded-xl" />
          <Skeleton className="hidden h-96 w-full rounded-xl xl:block" />
        </div>
      ) : (
        <BatchForm
          crops={crops.data ?? []}
          operator={{ name: user?.name, email: user?.email, farmName: user?.farmName }}
          submitLabel="Publish batch"
          preview
          onSubmit={create}
          onCancel={() => router.push("/dashboard/operator/my-batches")}
        />
      )}
    </div>
  )
}
