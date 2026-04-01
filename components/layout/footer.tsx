import Link from "next/link"
import { Globe, Share2 } from "lucide-react"

const footerLinks = [
  { href: "/privacidad", label: "Privacidad" },
  { href: "/terminos", label: "Términos" },
  { href: "/contacto", label: "Contacto" },
  { href: "/faq", label: "FAQ" },
]

const demoLinks = [
  { href: "/dashboard/entity-admin", label: "Ver Demo CHEC" },
  { href: "/dashboard/ops", label: "Ver Demo Ops" },
  { href: "/dashboard/operator", label: "Ver Demo Operator" },
  { href: "/dashboard/ally", label: "Ver Demo Aliados" },
]

export function Footer() {
  return (
    <footer className="w-full py-12 px-6 bg-muted border-t border-border">
      <div className="flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto gap-8">
        <div className="flex flex-col items-center md:items-start gap-4">
          <span className="font-bold text-primary text-xl">BarrioActivo</span>
          <p className="text-xs text-muted-foreground tracking-wide">
            © {new Date().getFullYear()} BarrioActivo. The Civic Architect Framework.
          </p>
        </div>
        
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap justify-center gap-6">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs text-muted-foreground hover:text-primary transition-colors tracking-wide"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {demoLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs font-medium text-primary hover:text-primary/80 transition-colors tracking-wide px-3 py-1.5 rounded-full bg-primary/10 hover:bg-primary/15"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        
        <div className="flex gap-4">
          <button 
            className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors"
            aria-label="Compartir"
          >
            <Share2 className="w-4 h-4" />
          </button>
          <button 
            className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors"
            aria-label="Idioma"
          >
            <Globe className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  )
}
