import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { DashboardSidebar, type NavItem } from "@/components/dashboard/dashboard-sidebar"

// Navigation items with string-based icon identifiers
const navItems: NavItem[] = [
  { title: "Dashboard", href: "/dashboard/operator", icon: "layout-dashboard" },
  { title: "Mis Reportes", href: "/dashboard/operator/reportes", icon: "file-text", badge: 5 },
  { title: "Mi Zona", href: "/dashboard/operator/zona", icon: "map-pin" },
  { title: "Timeline", href: "/dashboard/operator/timeline", icon: "clock" },
]

export default function OperatorLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SidebarProvider>
      <DashboardSidebar
        navItems={navItems}
        entityName="CHEC"
        userName="Pedro Sánchez"
        userRole="Operador - Zona Norte"
        userAvatar="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100"
      />
      <SidebarInset className="bg-muted/30">
        {children}
      </SidebarInset>
    </SidebarProvider>
  )
}
