import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CheckCircle } from "lucide-react"

const features = [
  "Optimización de rutas de respuesta",
  "Analítica predictiva de mantenimiento",
  "Certificación de cumplimiento ESG",
]

const stats = [
  { value: "+450", label: "Empresas Activas", variant: "primary" },
  { value: "98%", label: "Satisfacción", variant: "secondary" },
  { value: "24/7", label: "Soporte", variant: "primary" },
  { value: "15m", label: "Tiempo Respuesta", variant: "secondary" },
]

export function BusinessSection() {
  return (
    <section className="py-24 px-6 bg-muted rounded-xl max-w-7xl mx-auto mb-32 overflow-hidden relative">
      {/* Background Pattern */}
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-5">
        <div className="w-full h-full bg-gradient-to-br from-primary to-secondary" />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        <div>
          <span className="text-secondary font-bold tracking-widest text-sm uppercase mb-4 block">
            Para el Sector Privado
          </span>
          <h2 className="text-4xl font-black text-foreground leading-tight mb-8">
            Únete a la Red de Operadores de BarrioActivo
          </h2>
          <p className="text-lg text-muted-foreground mb-10">
            Ofrecemos un panel de control avanzado para empresas que prestan servicios públicos, 
            permitiendo una coordinación sin precedentes con las autoridades locales.
          </p>
          
          <ul className="space-y-4 mb-10">
            {features.map((feature) => (
              <li key={feature} className="flex items-center gap-3 text-foreground font-medium">
                <CheckCircle className="w-5 h-5 text-primary fill-primary/20" />
                {feature}
              </li>
            ))}
          </ul>
          
          <Link href="/contacto">
            <Button 
              size="lg" 
              className="bg-foreground text-background hover:bg-foreground/90"
            >
              Solicitar Alianza
            </Button>
          </Link>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          {stats.map((stat, index) => (
            <div 
              key={stat.label}
              className={`aspect-square bg-card rounded-xl shadow-sm p-8 flex flex-col justify-center items-center text-center ${
                index % 2 === 1 ? 'mt-8' : ''
              }`}
            >
              <span className={`text-4xl font-black mb-2 ${
                stat.variant === 'primary' ? 'text-primary' : 'text-secondary'
              }`}>
                {stat.value}
              </span>
              <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
