"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ChevronRight, MapPin } from "lucide-react"
import { type Report, priorityColors, statusColors } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

interface ReportListProps {
  reports: Report[]
  title?: string
  showEntity?: boolean
  maxItems?: number
  viewAllHref?: string
}

export function ReportList({
  reports,
  title = "Reportes Recientes",
  showEntity = false,
  maxItems = 5,
  viewAllHref,
}: ReportListProps) {
  const displayReports = reports.slice(0, maxItems)

  return (
    <Card className="border-border">
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <CardTitle className="text-lg font-bold">{title}</CardTitle>
        {viewAllHref && (
          <Link href={viewAllHref}>
            <Button variant="ghost" size="sm" className="text-secondary">
              Ver todos
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        )}
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-border">
          {displayReports.map((report) => {
            const priority = priorityColors[report.priority]
            const status = statusColors[report.status]

            return (
              <div
                key={report.id}
                className="px-6 py-4 hover:bg-muted/50 transition-colors cursor-pointer"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-mono text-muted-foreground">
                        {report.id}
                      </span>
                      {showEntity && (
                        <Badge variant="outline" className="text-xs">
                          {report.entity}
                        </Badge>
                      )}
                    </div>
                    <h4 className="font-medium text-foreground truncate">
                      {report.title}
                    </h4>
                    <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                      <MapPin className="w-3 h-3" />
                      <span className="truncate">{report.address}</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <Badge className={cn(priority.bg, priority.text, "border-0")}>
                      {report.priority.toUpperCase()}
                    </Badge>
                    <Badge className={cn(status.bg, status.text, "border-0")}>
                      {status.label}
                    </Badge>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
        {reports.length === 0 && (
          <div className="px-6 py-12 text-center text-muted-foreground">
            No hay reportes para mostrar
          </div>
        )}
      </CardContent>
    </Card>
  )
}
