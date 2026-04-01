"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, ChevronDown } from "lucide-react"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useState } from "react"

const navLinks = [
  { href: "/", label: "Servicios", active: true },
  { href: "/reportes", label: "Reportes" },
  { href: "/nosotros", label: "Nosotros" },
]

const dashboardLinks = [
  { href: "/dashboard/entity-admin", label: "Dashboard EntityAdmin (CHEC)" },
  { href: "/dashboard/ops", label: "Dashboard Ops (BarrioActivo)" },
  { href: "/dashboard/operator", label: "Dashboard Operator (Campo)" },
  { href: "/dashboard/ally", label: "Dashboard Aliados (Alcaldia)" },
]

export function TopNavBar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="w-full sticky top-0 z-50 bg-card/70 backdrop-blur-xl border-b border-border shadow-sm">
      <nav className="flex justify-between items-center px-6 py-3 w-full max-w-7xl mx-auto">
        <div className="flex items-center gap-8">
          <Link href="/" className="text-xl font-black tracking-tighter text-primary">
            BarrioActivo
          </Link>
          <div className="hidden md:flex gap-6 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`transition-colors ${
                  link.active
                    ? "text-primary font-semibold"
                    : "text-muted-foreground hover:text-primary"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors">
                Dashboard
                <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-64">
                {dashboardLinks.map((link) => (
                  <DropdownMenuItem key={link.href} asChild>
                    <Link href={link.href} className="w-full cursor-pointer">
                      {link.label}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <Link href="/login">
            <Button variant="outline" className="hidden sm:inline-flex border-primary/20 text-primary hover:bg-primary/5">
              INGRESAR
            </Button>
          </Link>
          
          {/* Mobile Menu */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Abrir menú</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px]">
              <div className="flex flex-col gap-6 mt-8">
                <Link href="/" className="text-xl font-black tracking-tighter text-primary">
                  BarrioActivo
                </Link>
                <nav className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={`text-lg transition-colors ${
                        link.active
                          ? "text-primary font-semibold"
                          : "text-muted-foreground hover:text-primary"
                      }`}
                    >
                      {link.label}
                    </Link>
                  ))}
                  <div className="pt-4 border-t border-border">
                    <span className="text-sm font-semibold text-foreground mb-2 block">Dashboard</span>
                    {dashboardLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className="block py-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </nav>
                <Link href="/login" onClick={() => setOpen(false)}>
                  <Button className="w-full bg-primary text-primary-foreground">
                    INGRESAR
                  </Button>
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  )
}
