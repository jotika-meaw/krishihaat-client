"use client"

import { Loader2, Search } from "lucide-react"
import { useSearchParams } from "next/navigation"
import { Suspense, useEffect, useState } from "react"
import { toast } from "sonner"
import { FilterTabs } from "@/components/dashboard/filter-tabs"
import { Panel } from "@/components/dashboard/panel"
import { UserAvatar } from "@/components/layout/user-menu"
import { EmptyState } from "@/components/shared/empty-state"
import { PageHeader } from "@/components/shared/page-header"
import { Pager } from "@/components/shared/pager"
import { StatusBadge } from "@/components/shared/status-badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Skeleton } from "@/components/ui/skeleton"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ROLE_LABEL } from "@/lib/constants"
import { formatDate } from "@/lib/format"
import { authApi, useAuthQuery } from "@/lib/use-api"
import type { PageMeta, User } from "@/types"

type UsersMeta = PageMeta & { counts?: { all: number; user: number; operator: number; admin: number; waiting: number } }
const LIMIT = 10

function RoleBadge({ role }: { role: string }) {
  return (
    <span className="inline-flex h-6 items-center rounded-full bg-muted px-2.5 text-xs font-medium whitespace-nowrap">
      {ROLE_LABEL[role] ?? role}
    </span>
  )
}

function AdminUsersInner() {
  // Deep links like /dashboard/admin/users?role=operator (overview "All users").
  const paramRole = useSearchParams().get("role")
  const initialRole = paramRole === "user" || paramRole === "operator" || paramRole === "admin" ? paramRole : "all"
  const [roleOverride, setRoleOverride] = useState<string | null>(null)
  const role = roleOverride ?? initialRole
  const [search, setSearch] = useState("")
  const [debouncedSearch, setDebouncedSearch] = useState("")
  const [page, setPage] = useState(1)
  const [busyId, setBusyId] = useState<string | null>(null)

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search.trim()), 400)
    return () => clearTimeout(t)
  }, [search])

  const q = useAuthQuery<User[]>("/admin/users", {
    role: role === "all" ? undefined : role,
    search: debouncedSearch || undefined,
    page,
    limit: LIMIT,
  })
  const users = q.data ?? []
  const meta = q.meta as UsersMeta | undefined
  const counts = meta?.counts

  const changeRole = (v: string) => {
    setRoleOverride(v)
    setPage(1)
  }
  const changeSearch = (v: string) => {
    setSearch(v)
    setPage(1)
  }

  const toggleVerify = async (u: User) => {
    const id = u._id ?? u.id
    if (!id) return
    setBusyId(id)
    try {
      await authApi(`/admin/users/${id}/verify`, { method: "PATCH", body: { isVerified: !u.isVerified } })
      toast.success(u.isVerified ? `${u.farmName ?? u.name} unverified` : `${u.farmName ?? u.name} verified`, {
        description: u.isVerified ? "They can no longer post batches." : "They can now post batches.",
      })
      await q.reload()
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not update verification.")
    } finally {
      setBusyId(null)
    }
  }

  const total = meta?.total ?? users.length
  const showingFrom = total === 0 ? 0 : (page - 1) * LIMIT + 1
  const showingTo = Math.min(total, page * LIMIT)

  return (
    <div className="space-y-6">
      <PageHeader title="Users" description="Verify farmer groups before they can post batches." />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <FilterTabs
          label="Filter users by role"
          value={role}
          onChange={changeRole}
          tabs={[
            { value: "all", label: "All", count: counts?.all },
            { value: "user", label: "Buyers", count: counts?.user },
            { value: "operator", label: "Operators", count: counts?.operator },
            { value: "admin", label: "Admins", count: counts?.admin },
          ]}
        />
        <label className="relative block w-full sm:w-64">
          <span className="sr-only">Search users</span>
          <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <Input value={search} onChange={(e) => changeSearch(e.target.value)} placeholder="Search name or email…" className="pl-8" />
        </label>
      </div>

      <Panel
        flush
        footer={
          <>
            <span className="tabular-nums">
              {total > 0 ? `Showing ${showingFrom}–${showingTo} of ${total}` : "0 users"}
            </span>
            <Pager page={page} totalPages={meta?.totalPages ?? 1} onPage={setPage} />
          </>
        }
      >
        {q.loading ? (
          <div className="space-y-3 p-5">
            {[0, 1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-14 w-full rounded-lg" />
            ))}
          </div>
        ) : users.length === 0 ? (
          <EmptyState
            title="No users found"
            description={debouncedSearch ? `Nothing matches “${debouncedSearch}”. Try another name or email.` : "No users in this group yet."}
          />
        ) : (
          <>
            <div className="hidden overflow-x-auto md:block">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>District</TableHead>
                    <TableHead>Joined</TableHead>
                    <TableHead>Verification</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.map((u) => (
                    <TableRow key={u._id ?? u.id ?? u.email}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <UserAvatar user={{ name: u.farmName ?? u.name, image: u.image }} className="size-9 shrink-0" />
                          <div className="min-w-0">
                            <p className="font-medium whitespace-normal">{u.farmName ?? u.name}</p>
                            <p className="truncate text-[13px] text-muted-foreground">{u.email}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <RoleBadge role={u.role} />
                      </TableCell>
                      <TableCell>{u.district ?? "—"}</TableCell>
                      <TableCell className="tabular-nums">{formatDate(u.createdAt)}</TableCell>
                      <TableCell>
                        {u.role === "operator" ? (
                          <StatusBadge status={u.isVerified ? "verified" : "waiting"} />
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        {u.role === "operator" && (
                          <Button
                            size="xs"
                            variant={u.isVerified ? "outline" : "default"}
                            onClick={() => void toggleVerify(u)}
                            disabled={busyId === (u._id ?? u.id)}
                          >
                            {busyId === (u._id ?? u.id) && <Loader2 className="animate-spin" />}
                            {u.isVerified ? "Unverify" : "Verify"}
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            <ul className="space-y-3 p-4 md:hidden">
              {users.map((u) => (
                <li key={u._id ?? u.id ?? u.email} className="rounded-xl border bg-card p-4 shadow-xs">
                  <div className="flex items-start gap-3">
                    <UserAvatar user={{ name: u.farmName ?? u.name, image: u.image }} className="size-10 shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="font-medium">{u.farmName ?? u.name}</p>
                      <p className="truncate text-[13px] text-muted-foreground">{u.email}</p>
                      <p className="mt-0.5 text-[13px] text-muted-foreground">
                        {ROLE_LABEL[u.role] ?? u.role} · {u.district ?? "—"} · joined {formatDate(u.createdAt)}
                      </p>
                    </div>
                  </div>
                  {u.role === "operator" && (
                    <div className="mt-3 flex items-center justify-between gap-3 border-t pt-3">
                      <StatusBadge status={u.isVerified ? "verified" : "waiting"} />
                      <Button
                        size="xs"
                        variant={u.isVerified ? "outline" : "default"}
                        onClick={() => void toggleVerify(u)}
                        disabled={busyId === (u._id ?? u.id)}
                      >
                        {busyId === (u._id ?? u.id) && <Loader2 className="animate-spin" />}
                        {u.isVerified ? "Unverify" : "Verify"}
                      </Button>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </>
        )}
      </Panel>
    </div>
  )
}

export default function AdminUsersPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-3">
          <Skeleton className="h-10 w-64" />
          <Skeleton className="h-96 w-full rounded-xl" />
        </div>
      }
    >
      <AdminUsersInner />
    </Suspense>
  )
}
