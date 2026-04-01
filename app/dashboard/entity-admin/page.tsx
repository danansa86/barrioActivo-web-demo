import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { StatsCard } from "@/components/dashboard/stats-card"
import { ReportList } from "@/components/dashboard/report-list"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  Clock, 
  Loader2, 
  CheckCircle, 
  FileText, 
  MapPin, 
  Users, 
  Calendar,
  BarChart3,
  Plus
} from "lucide-react"
import { mockReports, mockZones, getReportsByEntity } from "@/lib/mock-data"
import Link from "next/link"

const quickActions = [
  { title: "Reportes", icon: FileText, href: "/dashboard/entity-admin/reportes", color: "bg-primary" },
  { title: "Zonas", icon: MapPin, href: "/dashboard/entity-admin/zonas", color: "bg-secondary" },
  { title: "Equipos", icon: Users, href: "/dashboard/entity-admin/equipos", color: "bg-amber-500" },
  { title: "Eventos", icon: Calendar, href: "/dashboard/entity-admin/eventos", color: "bg-destructive" },
  { title: "Analytics", icon: BarChart3, href: "/dashboard/entity-admin/analytics", color: "bg-primary" },
  { title: "Crear Reporte", icon: Plus, href: "/dashboard/entity-admin/reportes/nuevo", color: "bg-secondary" },
]

export default function EntityAdminDashboard() {
  // Mock data for CHEC
  const entityReports = getReportsByEntity("ent-001")
  const pendingCount = entityReports.filter(r => r.status === "pendiente").length
  const inProgressCount = entityReports.filter(r => r.status === "en-proceso").length
  const resolvedCount = entityReports.filter(r => r.status === "resuelto").length

  return (
    <div className="flex flex-col min-h-screen">
      <DashboardHeader 
        title="Dashboard" 
        subtitle="Central Hidroeléctrica de Caldas (CHEC)"
        showSearch 
      />
      
      <main className="flex-1 p-6 space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatsCard
            title="Pendientes"
            value={23}
            subtitle="Requieren atención"
            icon={<Clock className="w-5 h-5 text-amber-600" />}
            variant="warning"
          />
          <StatsCard
            title="En Proceso"
            value={38}
            subtitle="Siendo atendidos"
            icon={<Loader2 className="w-5 h-5 text-secondary" />}
            variant="secondary"
          />
          <StatsCard
            title="Resueltos"
            value={89}
            subtitle="Este mes"
            icon={<CheckCircle className="w-5 h-5 text-green-600" />}
            variant="success"
          />
        </div>

        {/* Quick Actions Grid */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-lg font-bold">Acciones Rápidas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {quickActions.map((action) => (
                <Link key={action.href} href={action.href}>
                  <Button
                    variant="outline"
                    className="w-full h-auto py-6 flex flex-col gap-2 hover:bg-muted"
                  >
                    <div className={`p-2 rounded-lg ${action.color}`}>
                      <action.icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-sm font-medium">{action.title}</span>
                  </Button>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Reports */}
          <div className="lg:col-span-2">
            <ReportList
              reports={entityReports}
              title="Reportes Recientes"
              viewAllHref="/dashboard/entity-admin/reportes"
            />
          </div>

          {/* Zones Summary */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-lg font-bold">Reportes por Zona</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {mockZones.map((zone) => (
                <div
                  key={zone.id}
                  className="flex items-center justify-between p-3 bg-muted rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                      <MapPin className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{zone.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {zone.operators} operadores
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-foreground">{zone.totalReports}</p>
                    <p className="text-xs text-muted-foreground">reportes</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
