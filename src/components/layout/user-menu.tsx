"use client"

import { LayoutDashboard, LogOut, UserRound } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { clearApiToken, signOut } from "@/lib/auth-client"
import { dashboardPath, ROLE_LABEL } from "@/lib/constants"
import { initials } from "@/lib/format"

type MenuUser = { name: string; email: string; image?: string | null; role?: string | null }

export function UserAvatar({ user, className }: { user: Pick<MenuUser, "name" | "image">; className?: string }) {
  return (
    <Avatar className={className}>
      {user.image ? <AvatarImage src={user.image} alt="" /> : null}
      <AvatarFallback className="bg-brand-tint font-semibold text-primary">{initials(user.name)}</AvatarFallback>
    </Avatar>
  )
}

export function useLogout() {
  const router = useRouter()
  return async () => {
    await signOut()
    clearApiToken()
    toast.success("You are logged out")
    router.push("/")
    router.refresh()
  }
}

/** Profile image that opens: name, role badge, Dashboard link and Logout. */
export function UserMenu({ user }: { user: MenuUser }) {
  const logout = useLogout()
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="rounded-full ring-offset-2 outline-none focus-visible:ring-2 focus-visible:ring-ring" aria-label="Account menu">
        <UserAvatar user={user} className="size-9" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <div className="flex items-center gap-3 px-2 py-2.5">
          <UserAvatar user={user} className="size-10" />
          <div className="min-w-0">
            <p className="truncate font-semibold">{user.name}</p>
            <p className="truncate text-xs text-muted-foreground">{user.email}</p>
            <span className="mt-1 inline-block rounded-full bg-muted px-2 py-0.5 text-[11px] font-medium">{ROLE_LABEL[user.role ?? "user"]}</span>
          </div>
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuItem render={<Link href={dashboardPath(user.role)} />}>
          <LayoutDashboard /> Dashboard
        </DropdownMenuItem>
        <DropdownMenuItem render={<Link href="/dashboard/profile" />}>
          <UserRound /> Profile
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={logout}>
          <LogOut /> Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
