import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { DashboardSidebar, type NavItem } from "@/components/dashboard/dashboard-sidebar"

// Navigation items with string-based icon identifiers
const navItems: NavItem[] = [
  { title: "Home", href: "/dashboard/ally", icon: "home" },
  { title: "Mis Eventos", href: "/dashboard/ally/eventos", icon: "calendar" },
  { title: "Crear Evento", href: "/dashboard/ally/eventos/nuevo", icon: "plus-circle" },
  { title: "Mi Perfil", href: "/dashboard/ally/perfil", icon: "user-circle" },
]

export default function AllyLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SidebarProvider>
      <DashboardSidebar
        navItems={navItems}
        entityName="Alcaldía Santa Rosa"
        userName="Coordinador Eventos"
        userRole="Aliado"
      />
      <SidebarInset className="bg-muted/30">
        {children}
      </SidebarInset>
    </SidebarProvider>
  )
}
