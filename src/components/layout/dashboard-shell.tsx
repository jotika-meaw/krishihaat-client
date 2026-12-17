"use client"

import {
  BarChart3, ClipboardList, Grid2x2, Home, LayoutDashboard, Leaf, List, LogOut, MessageCircle, Package, PlusCircle, Receipt, UserRound, Users, Wallet,
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { buttonVariants } from "@/components/ui/button"
import {
  Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuButton,
  SidebarMenuItem, SidebarProvider, SidebarTrigger,
} from "@/components/ui/sidebar"
import { useSession } from "@/lib/auth-client"
import { ROLE_LABEL } from "@/lib/constants"
import { Logo } from "./logo"
import { ThemeToggle } from "./theme-toggle"
import { UserAvatar, useLogout } from "./user-menu"

const MENUS = {
  user: [
    { href: "/dashboard/user", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/user/orders", label: "My orders", icon: Package },
    { href: "/dashboard/user/payments", label: "Payment history", icon: Receipt },
    { href: "/assistant", label: "Harvest assistant", icon: MessageCircle },
  ],
  operator: [
    { href: "/dashboard/operator", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/operator/add-batch", label: "Add batch", icon: PlusCircle },
    { href: "/dashboard/operator/my-batches", label: "My batches", icon: List },
  ],
  admin: [
    { href: "/dashboard/admin", label: "Overview", icon: BarChart3 },
    { href: "/dashboard/admin/crops", label: "Crops", icon: Leaf },
    { href: "/dashboard/admin/users", label: "Users", icon: Users },
    { href: "/dashboard/admin/batches", label: "All batches", icon: Grid2x2 },
    { href: "/dashboard/admin/transactions", label: "Transactions", icon: Wallet },
  ],
} as const

const ROOTS = ["/dashboard/user", "/dashboard/operator", "/dashboard/admin"]
const active = (path: string, href: string) => (ROOTS.includes(href) ? path === href : path.startsWith(href))

/** Dashboard layout: collapsible role-based sidebar and a top bar with the user's photo, name and role. */
export function DashboardShell({ children, role }: { children: React.ReactNode; role: "user" | "operator" | "admin" }) {
  const pathname = usePathname()
  const { data: session } = useSession()
  const logout = useLogout()
  const user = session?.user
  const items = [...MENUS[role], { href: "/dashboard/profile", label: "Profile", icon: UserRound }]
  const title = items.find((i) => active(pathname, i.href))?.label ?? "Dashboard"

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        <SidebarHeader className="h-16 justify-center px-3 group-data-[collapsible=icon]:px-2">
          <Logo className="group-data-[collapsible=icon]:[&_span]:hidden" />
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu>
                {items.map((i) => (
                  <SidebarMenuItem key={i.href}>
                    <SidebarMenuButton isActive={active(pathname, i.href)} tooltip={i.label} render={<Link href={i.href} />}>
                      <i.icon /> <span>{i.label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Back to home" render={<Link href="/" />}>
                <Home /> <span>Back to home</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Log out" onClick={logout}>
                <LogOut /> <span>Log out</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset className="bg-surface">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b bg-background px-4 sm:px-6">
          <SidebarTrigger aria-label="Toggle sidebar" />
          <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <ClipboardList className="hidden size-4 sm:block" /> Dashboard <span aria-hidden>/</span>
            <b className="font-medium text-foreground">{title}</b>
          </p>
          <div className="ml-auto flex items-center gap-2">
            <Link href="/" className={buttonVariants({ variant: "ghost", size: "sm", className: "hidden sm:inline-flex" })}>
              <Home /> Home
            </Link>
            <ThemeToggle />
            {user && (
              <div className="flex items-center gap-2.5 border-l pl-3">
                <UserAvatar user={user} className="size-9" />
                <div className="hidden leading-tight sm:block">
                  <p className="text-sm font-semibold">{user.name}</p>
                  <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-medium">{ROLE_LABEL[role]}</span>
                </div>
              </div>
            )}
          </div>
        </header>
        <div className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col gap-6 p-4 sm:p-6 lg:p-8">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  )
}
