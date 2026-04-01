import Link from "next/link"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { StatsCard } from "@/components/dashboard/stats-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  Calendar, 
  CheckCircle,
  PlusCircle,
  AlertTriangle,
  MapPin,
  Clock,
} from "lucide-react"
import { mockEvents, eventTypeConfig } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

export default function AllyDashboard() {
  // Filter events for Alcaldía
  const allyEvents = mockEvents.filter(e => e.entityId === "ent-004")
  const activeEvents = allyEvents.filter(e => e.isActive)

  return (
    <div className="flex flex-col min-h-screen">
      <DashboardHeader 
        title="Portal de Aliados" 
        subtitle="Alcaldía de Santa Rosa"
      />
      
      <main className="flex-1 p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <StatsCard
            title="Mis Eventos"
            value={allyEvents.length}
            subtitle="Total publicados"
            icon={<Calendar className="w-5 h-5 text-primary" />}
            variant="primary"
          />
          <StatsCard
            title="Eventos Activos"
            value={activeEvents.length}
            subtitle="En curso ahora"
            icon={<CheckCircle className="w-5 h-5 text-green-600" />}
            variant="success"
          />
        </div>

        {/* Quick Action Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link href="/dashboard/ally/eventos/nuevo?type=civico">
            <Card className="border-border hover:border-primary/50 transition-colors cursor-pointer group">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="p-4 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-colors">
                  <Calendar className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground text-lg">Crear Evento Cívico</h3>
                  <p className="text-sm text-muted-foreground">
                    Festivales, jornadas culturales, actividades comunitarias
                  </p>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/dashboard/ally/eventos/nuevo?type=urgente">
            <Card className="border-border border-destructive/20 hover:border-destructive/50 transition-colors cursor-pointer group">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="p-4 bg-destructive/10 rounded-xl group-hover:bg-destructive/20 transition-colors">
                  <AlertTriangle className="w-8 h-8 text-destructive" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground text-lg">Crear Alerta Urgente</h3>
                  <p className="text-sm text-muted-foreground">
                    Cortes de servicio, emergencias, avisos importantes
                  </p>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Events List */}
        <Card className="border-border">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-bold">Mis Eventos</CardTitle>
            <Link href="/dashboard/ally/eventos/nuevo">
              <Button size="sm" className="bg-primary text-primary-foreground">
                <PlusCircle className="w-4 h-4 mr-2" />
                Nuevo Evento
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-border">
              {allyEvents.map((event) => {
                const typeConfig = eventTypeConfig[event.type]
                const startDate = new Date(event.startDate)
                const endDate = new Date(event.endDate)

                return (
                  <div
                    key={event.id}
                    className="px-6 py-4 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex gap-4">
                        <div className={cn(
                          "p-3 rounded-lg flex-shrink-0",
                          typeConfig.bg
                        )}>
                          {event.type === "urgente" && <AlertTriangle className={cn("w-5 h-5", typeConfig.text)} />}
                          {event.type === "civico" && <Calendar className={cn("w-5 h-5", typeConfig.text)} />}
                          {event.type === "servicio" && <CheckCircle className={cn("w-5 h-5", typeConfig.text)} />}
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <Badge className={cn(typeConfig.bg, typeConfig.text, "border-0")}>
                              {typeConfig.label}
                            </Badge>
                            {event.isActive && (
                              <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50">
                                ACTIVO
                              </Badge>
                            )}
                          </div>
                          <h4 className="font-medium text-foreground">{event.title}</h4>
                          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                            {event.description}
                          </p>
                          <div className="flex flex-wrap items-center gap-4 mt-2 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {startDate.toLocaleDateString("es")} - {endDate.toLocaleDateString("es")}
                            </span>
                            {event.location && (
                              <span className="flex items-center gap-1">
                                <MapPin className="w-3 h-3" />
                                {event.location}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" className="text-secondary">
                        Editar
                      </Button>
                    </div>
                  </div>
                )
              })}
              {allyEvents.length === 0 && (
                <div className="px-6 py-12 text-center text-muted-foreground">
                  <Calendar className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No tienes eventos creados aún</p>
                  <Link href="/dashboard/ally/eventos/nuevo">
                    <Button className="mt-4 bg-primary text-primary-foreground">
                      Crear tu primer evento
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* All Events Preview (from other entities) */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-lg font-bold">Eventos de la Comunidad</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {mockEvents.slice(0, 6).map((event) => {
                const typeConfig = eventTypeConfig[event.type]
                return (
                  <div
                    key={event.id}
                    className="p-4 bg-muted rounded-lg"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className={cn(typeConfig.bg, typeConfig.text, "border-0 text-xs")}>
                        {typeConfig.label}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {event.entityName}
                      </span>
                    </div>
                    <h4 className="font-medium text-foreground text-sm line-clamp-1">
                      {event.title}
                    </h4>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                      {event.description}
                    </p>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
