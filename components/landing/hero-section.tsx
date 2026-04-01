import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative pt-20 pb-32 px-6 overflow-hidden bg-background">
      {/* Background Gradient */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="z-10">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-foreground tracking-tighter leading-[1.1] mb-6 text-balance">
            Empoderando Tu <span className="text-primary">Comunidad</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed mb-10 max-w-lg">
            Plataforma de gestión cívica y servicios públicos diseñada para transformar la interacción entre ciudadanos y su entorno urbano.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/login">
              <Button 
                size="lg" 
                className="bg-primary text-primary-foreground shadow-xl shadow-primary/20 hover:scale-[1.02] transition-transform"
              >
                Comenzar ahora
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/reportes">
              <Button 
                size="lg" 
                variant="outline"
                className="bg-card border-border shadow-sm hover:bg-muted"
              >
                Ver reportes
              </Button>
            </Link>
          </div>
        </div>
        
        <div className="relative group">
          <div className="absolute -inset-4 bg-gradient-to-tr from-primary/10 to-secondary/10 blur-2xl rounded-xl opacity-50 group-hover:opacity-80 transition-opacity" />
          <div className="relative bg-card/70 backdrop-blur-xl border border-border/40 p-2 rounded-xl shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80" 
              alt="Dashboard de BarrioActivo mostrando analytics y reportes de comunidad"
              className="w-full h-auto rounded-lg"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
