import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface StatsCardProps {
  title: string
  value: string | number
  subtitle?: string
  icon?: React.ReactNode
  variant?: "default" | "primary" | "secondary" | "warning" | "success"
  className?: string
}

const variantStyles = {
  default: {
    bg: "bg-card",
    iconBg: "bg-muted",
    valueColor: "text-foreground",
  },
  primary: {
    bg: "bg-card",
    iconBg: "bg-primary/10",
    valueColor: "text-primary",
  },
  secondary: {
    bg: "bg-card",
    iconBg: "bg-secondary/10",
    valueColor: "text-secondary",
  },
  warning: {
    bg: "bg-card",
    iconBg: "bg-amber-100",
    valueColor: "text-amber-600",
  },
  success: {
    bg: "bg-card",
    iconBg: "bg-green-100",
    valueColor: "text-green-600",
  },
}

export function StatsCard({
  title,
  value,
  subtitle,
  icon,
  variant = "default",
  className,
}: StatsCardProps) {
  const styles = variantStyles[variant]

  return (
    <Card className={cn(styles.bg, "border-border shadow-sm", className)}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className={cn("text-3xl font-bold mt-1", styles.valueColor)}>
              {value}
            </p>
            {subtitle && (
              <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
            )}
          </div>
          {icon && (
            <div className={cn("p-3 rounded-lg", styles.iconBg)}>
              {icon}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
