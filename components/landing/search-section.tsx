"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

export function SearchSection() {
  const [searchQuery, setSearchQuery] = useState("")

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    // Mock search - en producción conectar con API
    console.log("Buscando reporte:", searchQuery)
  }

  return (
    <section className="px-6 -mt-16 relative z-20">
      <div className="max-w-4xl mx-auto bg-card/70 backdrop-blur-xl p-8 rounded-xl shadow-xl border border-border/50">
        <h3 className="text-sm font-bold text-primary uppercase tracking-widest mb-4">
          Busca tu reporte
        </h3>
        <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
          <div className="flex-grow relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground h-5 w-5" />
            <Input
              type="text"
              placeholder="Ingresa el código o dirección del reporte..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 py-6 bg-muted border-none focus-visible:ring-secondary/50"
            />
          </div>
          <Button 
            type="submit"
            size="lg"
            className="bg-secondary text-secondary-foreground shadow-lg shadow-secondary/30 hover:scale-[1.02] transition-all px-10"
          >
            Buscar
          </Button>
        </form>
      </div>
    </section>
  )
}
