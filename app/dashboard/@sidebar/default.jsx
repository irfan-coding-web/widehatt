"use client"

import { History, FileSearch, LayoutDashboard, LogOut } from "lucide-react"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import {AuthButton }from "@/components/AuthButton"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar"

const items = [
  { title: "Overview", url: "/dashboard", icon: LayoutDashboard },
  { title: "Analysis", url: "/dashboard/analysis", icon: FileSearch },
  { title: "History", url: "/dashboard/history", icon: History },
]

export default function AppSidebar() {
  const pathname = usePathname()
  const [user, setUser] = useState(null)
  const supabase = createClient()

  useEffect(() => {
    async function getUser() {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
    }
    getUser()
  }, [])

  const avatarUrl = user?.user_metadata?.avatar_url
  const name = user?.user_metadata?.full_name || user?.user_metadata?.name || "User"
  const email = user?.email

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild isActive={pathname === "/dashboard/profile"}>
              <div>
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg overflow-hidden bg-primary/10">
                  {avatarUrl ? (
                    <img src={avatarUrl} alt="Profile" className="object-cover size-full" />
                  ) : (
                    <div className="bg-primary text-primary-foreground flex items-center justify-center size-full text-xs">
                      {name[0]}
                    </div>
                  )}
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-semibold text-foreground">{name}</span>
                  <span className="truncate text-xs text-muted-foreground">{email}</span>
                </div>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Workspace</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={pathname === item.url}>
                    <Link href={item.url}>
                      <item.icon className="size-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* FIXED FOOTER SECTION */}
      <SidebarFooter className="p-2 border-t border-sidebar-border">
        <SidebarMenu>
          <SidebarMenuItem>
             {/* If AuthButton is a custom component that contains its own <button>, 
                we wrap it here. If you want it to look perfect when collapsed, 
                ensure AuthButton uses SidebarMenuButton inside it.
             */}
            <AuthButton user={user} />
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}