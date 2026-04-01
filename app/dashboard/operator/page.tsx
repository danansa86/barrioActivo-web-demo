"use client"

import { useState } from "react"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { StatsCard } from "@/components/dashboard/stats-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  Clock, 
  CheckCircle, 
  MapPin,
  ChevronRight,
  ArrowRight,
} from "lucide-react"
import { mockReports, priorityColors, statusColors, type ReportStatus } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

export default function OperatorDashboard() {
  // Simulate operator's zone reports
  const zoneReports = mockReports.filter(r => r.zone === "Norte" && r.entityId === "ent-001")
  const myActiveReports = zoneReports.filter(r => r.status !== "resuelto")
  
  const [selectedReport, setSelectedReport] = useState<typeof zoneReports[0] | null>(
    myActiveReports[0] || null
  )

  const handleStatusChange = (newStatus: ReportStatus) => {
    if (selectedReport) {
      // In production, this would call an API
      console.log(`Cambiando estado de ${selectedReport.id} a ${newStatus}`)
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      <DashboardHeader 
        title="Mi Dashboard" 
        subtitle="Zona Norte - CHEC"
      />
      
      <main className="flex-1 p-6 space-y-6">
        {/* Personal Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <StatsCard
            title="Asignados"
            value={myActiveReports.length}
            subtitle="Reportes activos"
            icon={<Clock className="w-5 h-5 text-amber-600" />}
            variant="warning"
          />
          <StatsCard
            title="Resueltos Hoy"
            value={2}
            subtitle="Buen trabajo!"
            icon={<CheckCircle className="w-5 h-5 text-green-600" />}
            variant="success"
          />
          <StatsCard
            title="Este Mes"
            value={45}
            subtitle="Reportes resueltos"
            icon={<CheckCircle className="w-5 h-5 text-primary" />}
            variant="primary"
          />
          <StatsCard
            title="Mi Zona"
            value="Norte"
            subtitle="45 reportes totales"
            icon={<MapPin className="w-5 h-5 text-secondary" />}
            variant="secondary"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Zone Reports List */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-lg font-bold">Reportes de Mi Zona</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-border max-h-[500px] overflow-y-auto">
                {zoneReports.map((report) => {
                  const priority = priorityColors[report.priority]
                  const status = statusColors[report.status]
                  const isSelected = selectedReport?.id === report.id

                  return (
                    <button
                      key={report.id}
                      onClick={() => setSelectedReport(report)}
                      className={cn(
                        "w-full px-6 py-4 text-left hover:bg-muted/50 transition-colors",
                        isSelected && "bg-primary/5 border-l-4 border-l-primary"
                      )}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs font-mono text-muted-foreground">
                              {report.id}
                            </span>
                            <Badge className={cn(priority.bg, priority.text, "border-0 text-xs")}>
                              {report.priority.toUpperCase()}
                            </Badge>
                          </div>
                          <h4 className="font-medium text-foreground truncate">
                            {report.title}
                          </h4>
                          <p className="text-sm text-muted-foreground truncate mt-1">
                            {report.address}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={cn(status.bg, status.text, "border-0")}>
                            {status.label}
                          </Badge>
                          <ChevronRight className="w-4 h-4 text-muted-foreground" />
                        </div>
                      </div>
                    </button>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Report Detail / Status Change */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-lg font-bold">
                {selectedReport ? "Detalle del Reporte" : "Selecciona un Reporte"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {selectedReport ? (
                <div className="space-y-6">
                  {/* Report Info */}
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">
                        Código
                      </p>
                      <p className="font-mono text-lg text-foreground">{selectedReport.id}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">
                        Título
                      </p>
                      <p className="font-medium text-foreground">{selectedReport.title}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">
                        Descripción
                      </p>
                      <p className="text-muted-foreground">{selectedReport.description}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">
                        Ubicación
                      </p>
                      <div className="flex items-center gap-2 text-foreground">
                        <MapPin className="w-4 h-4 text-primary" />
                        {selectedReport.address}
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div>
                        <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">
                          Prioridad
                        </p>
                        <Badge className={cn(
                          priorityColors[selectedReport.priority].bg,
                          priorityColors[selectedReport.priority].text,
                          "border-0"
                        )}>
                          {selectedReport.priority.toUpperCase()}
                        </Badge>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">
                          Estado Actual
                        </p>
                        <Badge className={cn(
                          statusColors[selectedReport.status].bg,
                          statusColors[selectedReport.status].text,
                          "border-0"
                        )}>
                          {statusColors[selectedReport.status].label}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  {/* Status Change Actions */}
                  <div className="border-t border-border pt-6">
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-4">
                      Cambiar Estado
                    </p>
                    <div className="grid grid-cols-3 gap-3">
                      <Button
                        variant={selectedReport.status === "pendiente" ? "default" : "outline"}
                        className={cn(
                          selectedReport.status === "pendiente" && "bg-amber-500 hover:bg-amber-600"
                        )}
                        onClick={() => handleStatusChange("pendiente")}
                      >
                        Pendiente
                      </Button>
                      <Button
                        variant={selectedReport.status === "en-proceso" ? "default" : "outline"}
                        className={cn(
                          selectedReport.status === "en-proceso" && "bg-secondary hover:bg-secondary/90"
                        )}
                        onClick={() => handleStatusChange("en-proceso")}
                      >
                        En Proceso
                      </Button>
                      <Button
                        variant={selectedReport.status === "resuelto" ? "default" : "outline"}
                        className={cn(
                          selectedReport.status === "resuelto" && "bg-green-600 hover:bg-green-700"
                        )}
                        onClick={() => handleStatusChange("resuelto")}
                      >
                        Resuelto
                      </Button>
                    </div>
                  </div>

                  {/* Quick Action */}
                  <Button className="w-full bg-primary text-primary-foreground">
                    Ver en Mapa
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <MapPin className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>Selecciona un reporte de la lista para ver los detalles y cambiar su estado</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
