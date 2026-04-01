import { User, Building2, Users } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const benefits = [
  {
    icon: User,
    title: "Ciudadano",
    description: "Reporta incidencias en tiempo real, realiza trámites digitales y mantente informado sobre lo que sucede en tu calle.",
    color: "bg-primary/10",
    iconColor: "text-primary",
  },
  {
    icon: Building2,
    title: "Empresa",
    description: "Gestione concesiones, participe en licitaciones y visualice el impacto de sus servicios en la infraestructura urbana.",
    color: "bg-secondary/10",
    iconColor: "text-secondary",
  },
  {
    icon: Users,
    title: "Comunidad",
    description: "Organice eventos, vote en presupuestos participativos y fortalezca el tejido social de su barrio.",
    color: "bg-destructive/10",
    iconColor: "text-destructive",
  },
]

export function BenefitsSection() {
  return (
    <section className="py-32 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-20">
        <h2 className="text-4xl font-black text-foreground tracking-tight mb-4">
          Soluciones para cada actor
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Nuestra arquitectura cívica conecta a todas las partes interesadas para construir mejores ciudades.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {benefits.map((benefit) => (
          <Card 
            key={benefit.title}
            className="bg-card p-10 border-none shadow-sm group hover:translate-y-[-8px] transition-all duration-300"
          >
            <CardContent className="p-0 flex flex-col gap-6">
              <div className={`w-16 h-16 ${benefit.color} rounded-full flex items-center justify-center ${benefit.iconColor} group-hover:scale-110 transition-transform`}>
                <benefit.icon className="w-8 h-8" />
              </div>
              <h4 className="text-2xl font-bold text-foreground">{benefit.title}</h4>
              <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
