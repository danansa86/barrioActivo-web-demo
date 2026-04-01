import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { StatsCard } from "@/components/dashboard/stats-card"
import { ReportList } from "@/components/dashboard/report-list"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { 
  FileText, 
  Building2, 
  Calendar,
  AlertTriangle,
  Search,
  TrendingUp,
} from "lucide-react"
import { mockReports, mockEntities, mockEvents, globalStats } from "@/lib/mock-data"
import Link from "next/link"

export default function OpsDashboard() {
  const urgentEvents = mockEvents.filter(e => e.type === "urgente")

  return (
    <div className="flex flex-col min-h-screen">
      <DashboardHeader 
        title="Centro de Operaciones" 
        subtitle="BarrioActivo - Vista Global"
        showSearch 
      />
      
      <main className="flex-1 p-6 space-y-6">
        {/* Global Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <StatsCard
            title="Total Reportes"
            value={globalStats.totalReports}
            subtitle="En el sistema"
            icon={<FileText className="w-5 h-5 text-primary" />}
            variant="primary"
          />
          <StatsCard
            title="Entidades"
            value={globalStats.totalEntities}
            subtitle="Activas"
            icon={<Building2 className="w-5 h-5 text-secondary" />}
            variant="secondary"
          />
          <StatsCard
            title="Eventos Activos"
            value={globalStats.activeEvents}
            subtitle="En curso"
            icon={<Calendar className="w-5 h-5 text-primary" />}
            variant="primary"
          />
          <StatsCard
            title="Tasa Resolución"
            value="87%"
            subtitle="+5% vs mes anterior"
            icon={<TrendingUp className="w-5 h-5 text-green-600" />}
            variant="success"
          />
        </div>

        {/* Search Bar */}
        <Card className="border-border">
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Buscar reportes, entidades, eventos..."
                  className="pl-9 bg-muted border-none"
                />
              </div>
              <Button className="bg-primary text-primary-foreground">
                Buscar
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Reports by Entity */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-lg font-bold">Reportes por Entidad</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {mockEntities.map((entity) => (
                <Link 
                  key={entity.id} 
                  href={`/dashboard/ops/entidades/${entity.id}`}
                  className="block"
                >
                  <div className="flex items-center justify-between p-4 bg-muted rounded-lg hover:bg-muted/80 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Building2 className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-bold text-foreground">{entity.shortName}</p>
                        <p className="text-xs text-muted-foreground">{entity.name}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-primary">{entity.totalReports}</p>
                      <p className="text-xs text-muted-foreground">reportes</p>
                    </div>
                  </div>
                </Link>
              ))}
            </CardContent>
          </Card>

          {/* Urgent Alerts */}
          <Card className="border-border border-destructive/20">
            <CardHeader className="flex flex-row items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-destructive" />
              <CardTitle className="text-lg font-bold text-destructive">
                Alertas Urgentes
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {urgentEvents.length > 0 ? (
                urgentEvents.map((event) => (
                  <div
                    key={event.id}
                    className="p-4 bg-destructive/5 border border-destructive/20 rounded-lg"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <Badge className="bg-destructive text-destructive-foreground">
                        URGENTE
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {event.entityName}
                      </span>
                    </div>
                    <h4 className="font-medium text-foreground mb-1">
                      {event.title}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {event.description}
                    </p>
                    <p className="text-xs text-destructive mt-2 font-medium">
                      Expira: {new Date(event.endDate).toLocaleDateString("es")}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-center text-muted-foreground py-8">
                  No hay alertas urgentes
                </p>
              )}
            </CardContent>
          </Card>

          {/* Entity Stats Summary */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-lg font-bold">Resumen de Estados</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                <p className="text-sm text-amber-700 font-medium">Pendientes</p>
                <p className="text-3xl font-bold text-amber-600">
                  {mockEntities.reduce((sum, e) => sum + e.pendingReports, 0)}
                </p>
              </div>
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-700 font-medium">En Proceso</p>
                <p className="text-3xl font-bold text-blue-600">
                  {mockEntities.reduce((sum, e) => sum + e.inProgressReports, 0)}
                </p>
              </div>
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-sm text-green-700 font-medium">Resueltos</p>
                <p className="text-3xl font-bold text-green-600">
                  {mockEntities.reduce((sum, e) => sum + e.resolvedReports, 0)}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* All Reports */}
        <ReportList
          reports={mockReports}
          title="Todos los Reportes"
          showEntity
          maxItems={8}
          viewAllHref="/dashboard/ops/reportes"
        />
      </main>
    </div>
  )
}
