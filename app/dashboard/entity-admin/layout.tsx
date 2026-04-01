import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { DashboardSidebar, type NavItem } from "@/components/dashboard/dashboard-sidebar"

// Navigation items with string-based icon identifiers
const navItems: NavItem[] = [
  { title: "Dashboard", href: "/dashboard/entity-admin", icon: "layout-dashboard" },
  { title: "Reportes", href: "/dashboard/entity-admin/reportes", icon: "file-text", badge: 23 },
  { title: "Zonas", href: "/dashboard/entity-admin/zonas", icon: "map-pin" },
  { title: "Equipos", href: "/dashboard/entity-admin/equipos", icon: "users" },
  { title: "Eventos", href: "/dashboard/entity-admin/eventos", icon: "calendar" },
  { title: "Usuarios", href: "/dashboard/entity-admin/usuarios", icon: "user-circle" },
  { title: "Analytics", href: "/dashboard/entity-admin/analytics", icon: "bar-chart" },
  { title: "Settings", href: "/dashboard/entity-admin/settings", icon: "settings" },
]

export default function EntityAdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SidebarProvider>
      <DashboardSidebar
        navItems={navItems}
        entityName="CHEC"
        userName="Admin CHEC"
        userRole="Administrador"
      />
      <SidebarInset className="bg-muted/30">
        {children}
      </SidebarInset>
    </SidebarProvider>
  )
}
