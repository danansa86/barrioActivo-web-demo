"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { 
  Building2, 
  LogOut, 
  LayoutDashboard,
  FileText,
  MapPin,
  Users,
  Calendar,
  UserCircle,
  BarChart3,
  Settings,
  Clock,
  Home,
  PlusCircle,
  type LucideIcon
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

// Icon map to avoid passing functions from Server to Client Components
const iconMap: Record<string, LucideIcon> = {
  "layout-dashboard": LayoutDashboard,
  "file-text": FileText,
  "map-pin": MapPin,
  "users": Users,
  "calendar": Calendar,
  "user-circle": UserCircle,
  "bar-chart": BarChart3,
  "settings": Settings,
  "building": Building2,
  "clock": Clock,
  "home": Home,
  "plus-circle": PlusCircle,
}

export interface NavItem {
  title: string
  href: string
  icon: string // Changed from React.ElementType to string
  badge?: string | number
}

interface DashboardSidebarProps {
  navItems: NavItem[]
  entityName?: string
  entityLogo?: string
  userName?: string
  userRole?: string
  userAvatar?: string
}

export function DashboardSidebar({
  navItems,
  entityName = "BarrioActivo",
  userName = "Usuario",
  userRole = "Admin",
  userAvatar,
}: DashboardSidebarProps) {
  const pathname = usePathname()

  return (
    <Sidebar className="border-r border-sidebar-border">
      <SidebarHeader className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <Building2 className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <p className="font-bold text-sidebar-foreground">{entityName}</p>
            <p className="text-xs text-sidebar-foreground/60">Panel de Control</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => {
                const isActive = pathname === item.href
                const IconComponent = iconMap[item.icon] || LayoutDashboard
                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      className={cn(
                        "w-full",
                        isActive && "bg-sidebar-accent text-sidebar-accent-foreground"
                      )}
                    >
                      <Link href={item.href} className="flex items-center gap-3">
                        <IconComponent className="w-5 h-5" />
                        <span className="flex-1">{item.title}</span>
                        {item.badge && (
                          <span className="px-2 py-0.5 text-xs font-bold bg-primary text-primary-foreground rounded-full">
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3 mb-4">
          <Avatar className="h-9 w-9">
            <AvatarImage src={userAvatar} alt={userName} />
            <AvatarFallback className="bg-primary/10 text-primary text-sm font-bold">
              {userName.split(" ").map(n => n[0]).join("").slice(0, 2)}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-sidebar-foreground truncate">{userName}</p>
            <p className="text-xs text-sidebar-foreground/60 truncate">{userRole}</p>
          </div>
        </div>
        <Link href="/login">
          <Button variant="ghost" className="w-full justify-start text-sidebar-foreground/70 hover:text-sidebar-foreground">
            <LogOut className="w-4 h-4 mr-2" />
            Cerrar sesión
          </Button>
        </Link>
      </SidebarFooter>
    </Sidebar>
  )
}
