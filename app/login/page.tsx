"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Building2, Eye, EyeOff } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    // Mock login - redirige según el email
    // IMPORTANTE: El orden de las condiciones importa - verificar roles específicos primero
    setTimeout(() => {
      if (email.includes("operator")) {
        router.push("/dashboard/operator")
      } else if (email.includes("ops") || email.includes("barrio")) {
        router.push("/dashboard/ops")
      } else if (email.includes("ally") || email.includes("aliado") || email.includes("alcaldia")) {
        router.push("/dashboard/ally")
      } else if (email.includes("admin") || email.includes("chec")) {
        router.push("/dashboard/entity-admin")
      } else {
        // Default to entity admin for demo
        router.push("/dashboard/entity-admin")
      }
      setIsLoading(false)
    }, 1000)
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-br from-background via-background to-primary/5">
      {/* Background Effects */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[5%] w-[40%] h-[40%] rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute top-[40%] -right-[10%] w-[50%] h-[50%] rounded-full bg-secondary/10 blur-[150px]" />
      </div>

      {/* Logo Header */}
      <header className="mb-8 text-center relative z-10">
        <div className="inline-flex items-center justify-center mb-4">
          <Building2 className="w-12 h-12 text-primary" />
        </div>
        <h1 className="font-extrabold tracking-tighter text-4xl text-primary">BarrioActivo</h1>
        <p className="text-muted-foreground mt-2 tracking-wide uppercase text-xs font-bold">
          Tu ciudad, tu voz, tu impacto
        </p>
      </header>

      {/* Login Card */}
      <Card className="w-full max-w-md relative z-10 bg-card/70 backdrop-blur-xl border-border/50 shadow-xl">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Bienvenido de vuelta</CardTitle>
          <CardDescription>
            Ingresa tus credenciales para acceder al panel
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email">Correo electrónico</Label>
              <Input
                id="email"
                type="email"
                placeholder="admin@chec.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-muted border-none"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="password">Contraseña</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="bg-muted border-none pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full bg-primary text-primary-foreground shadow-lg shadow-primary/20"
              disabled={isLoading}
            >
              {isLoading ? "Ingresando..." : "INGRESAR"}
            </Button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-6 p-4 bg-muted rounded-lg">
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">
              Credenciales de Demo
            </p>
            <div className="space-y-1 text-sm text-muted-foreground">
              <p><span className="font-medium">Admin CHEC:</span> admin@chec.com</p>
              <p><span className="font-medium">Ops BarrioActivo:</span> ops@barrio.com</p>
              <p><span className="font-medium">Operador:</span> operator@chec.com</p>
              <p><span className="font-medium">Aliado:</span> aliado@alcaldia.gov</p>
            </div>
          </div>

          <div className="mt-6 text-center">
            <Link href="/" className="text-sm text-secondary hover:underline">
              Volver al inicio
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* Footer */}
      <footer className="mt-8 text-center px-6 relative z-10">
        <p className="text-xs text-muted-foreground leading-relaxed max-w-xs mx-auto">
          Al continuar, aceptas nuestros <span className="font-bold">Términos de Servicio</span> y{" "}
          <span className="font-bold">Política de Privacidad</span>.
        </p>
      </footer>
    </div>
  )
}
