import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { DashboardSidebar, type NavItem } from "@/components/dashboard/dashboard-sidebar"

// Navigation items with string-based icon identifiers
const navItems: NavItem[] = [
  { title: "Dashboard", href: "/dashboard/ops", icon: "layout-dashboard" },
  { title: "Todos los Reportes", href: "/dashboard/ops/reportes", icon: "file-text" },
  { title: "Entidades", href: "/dashboard/ops/entidades", icon: "building" },
  { title: "Eventos", href: "/dashboard/ops/eventos", icon: "calendar" },
  { title: "Analytics", href: "/dashboard/ops/analytics", icon: "bar-chart" },
  { title: "Settings", href: "/dashboard/ops/settings", icon: "settings" },
]

export default function OpsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SidebarProvider>
      <DashboardSidebar
        navItems={navItems}
        entityName="BarrioActivo"
        userName="Admin Ops"
        userRole="Operaciones"
      />
      <SidebarInset className="bg-muted/30">
        {children}
      </SidebarInset>
    </SidebarProvider>
  )
}
