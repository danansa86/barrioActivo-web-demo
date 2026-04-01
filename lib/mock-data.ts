// BarrioActivo Mock Data
// Este archivo contiene todos los datos de ejemplo para el MVP

export type ReportStatus = "pendiente" | "en-proceso" | "resuelto"
export type ReportPriority = "alta" | "media" | "baja"
export type EventType = "urgente" | "civico" | "comercial" | "servicio"

export interface Report {
  id: string
  title: string
  description: string
  entity: string
  entityId: string
  priority: ReportPriority
  status: ReportStatus
  address: string
  zone: string
  createdAt: string
  updatedAt: string
  imageUrl?: string
  reporterId?: string
  operatorId?: string
}

export interface Entity {
  id: string
  name: string
  shortName: string
  type: "government" | "utility" | "private"
  logo?: string
  totalReports: number
  pendingReports: number
  inProgressReports: number
  resolvedReports: number
}

export interface Zone {
  id: string
  name: string
  entityId: string
  totalReports: number
  operators: number
}

export interface Event {
  id: string
  title: string
  description: string
  type: EventType
  entityId: string
  entityName: string
  startDate: string
  endDate: string
  location?: string
  price?: string
  isActive: boolean
}

export interface User {
  id: string
  name: string
  email: string
  role: "citizen" | "operator" | "admin" | "ally"
  entityId?: string
  zoneId?: string
  avatar?: string
  reportsCreated: number
  reportsResolved: number
}

// ==================
// REPORTES
// ==================
export const mockReports: Report[] = [
  {
    id: "RPT-001",
    title: "Fuga de agua en Calle 10",
    description: "Fuga considerable de agua potable en la esquina de la Calle 10 con Carrera 5. El agua está corriendo hacia la calle hace más de 2 horas.",
    entity: "ESSMAR",
    entityId: "ent-002",
    priority: "alta",
    status: "pendiente",
    address: "Calle 10 #5-23, Sector Centro",
    zone: "Centro",
    createdAt: "2024-04-10T08:30:00Z",
    updatedAt: "2024-04-10T08:30:00Z",
    imageUrl: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=400",
    reporterId: "usr-001"
  },
  {
    id: "RPT-002",
    title: "Bache en Calle 23",
    description: "Bache grande en el carril derecho de la Calle 23. Representa peligro para vehículos y motocicletas.",
    entity: "CHEC",
    entityId: "ent-001",
    priority: "media",
    status: "en-proceso",
    address: "Calle 23 #45-12, Sector El Cable",
    zone: "Norte",
    createdAt: "2024-04-09T14:20:00Z",
    updatedAt: "2024-04-10T10:15:00Z",
    imageUrl: "https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?w=400",
    reporterId: "usr-002",
    operatorId: "usr-005"
  },
  {
    id: "RPT-003",
    title: "Poste caído",
    description: "Poste de alumbrado público caído después de la tormenta de anoche. Los cables están en el suelo.",
    entity: "CHEC",
    entityId: "ent-001",
    priority: "baja",
    status: "resuelto",
    address: "Carrera 15 #78-90, Sector Palermo",
    zone: "Sur",
    createdAt: "2024-04-08T06:45:00Z",
    updatedAt: "2024-04-09T16:30:00Z",
    reporterId: "usr-003",
    operatorId: "usr-005"
  },
  {
    id: "RPT-004",
    title: "Corte de luz sector norte",
    description: "Corte de energía eléctrica afectando a todo el sector norte desde las 6:00 AM. Múltiples manzanas sin servicio.",
    entity: "CHEC",
    entityId: "ent-001",
    priority: "alta",
    status: "pendiente",
    address: "Sector Norte - Múltiples direcciones",
    zone: "Norte",
    createdAt: "2024-04-10T06:15:00Z",
    updatedAt: "2024-04-10T06:15:00Z",
    reporterId: "usr-004"
  },
  {
    id: "RPT-005",
    title: "Alcantarilla sin tapa",
    description: "La tapa de la alcantarilla fue robada. Representa peligro para peatones y vehículos, especialmente de noche.",
    entity: "EMPORECA",
    entityId: "ent-003",
    priority: "alta",
    status: "en-proceso",
    address: "Calle 45 #12-34, Sector Centro",
    zone: "Centro",
    createdAt: "2024-04-09T18:00:00Z",
    updatedAt: "2024-04-10T09:00:00Z",
    imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400",
    reporterId: "usr-001",
    operatorId: "usr-006"
  },
  {
    id: "RPT-006",
    title: "Semáforo dañado",
    description: "El semáforo de la intersección no está funcionando correctamente. Todas las luces parpadean en amarillo.",
    entity: "CHEC",
    entityId: "ent-001",
    priority: "media",
    status: "pendiente",
    address: "Av. Principal con Calle 30",
    zone: "Centro",
    createdAt: "2024-04-10T07:45:00Z",
    updatedAt: "2024-04-10T07:45:00Z",
    reporterId: "usr-002"
  },
  {
    id: "RPT-007",
    title: "Árbol caído bloqueando vía",
    description: "Un árbol grande cayó sobre la vía después de los fuertes vientos. Bloquea completamente el paso.",
    entity: "EMPORECA",
    entityId: "ent-003",
    priority: "alta",
    status: "resuelto",
    address: "Carrera 8 #56-78, Sector Este",
    zone: "Este",
    createdAt: "2024-04-07T22:30:00Z",
    updatedAt: "2024-04-08T08:00:00Z",
    reporterId: "usr-003"
  },
  {
    id: "RPT-008",
    title: "Tubería rota en parque",
    description: "Tubería de riego del parque central está rota. El agua está inundando el área de juegos infantiles.",
    entity: "ESSMAR",
    entityId: "ent-002",
    priority: "media",
    status: "en-proceso",
    address: "Parque Central, Sector Centro",
    zone: "Centro",
    createdAt: "2024-04-09T11:00:00Z",
    updatedAt: "2024-04-10T08:30:00Z",
    reporterId: "usr-004",
    operatorId: "usr-007"
  }
]

// ==================
// ENTIDADES
// ==================
export const mockEntities: Entity[] = [
  {
    id: "ent-001",
    name: "Central Hidroeléctrica de Caldas",
    shortName: "CHEC",
    type: "utility",
    totalReports: 150,
    pendingReports: 23,
    inProgressReports: 38,
    resolvedReports: 89
  },
  {
    id: "ent-002",
    name: "Empresa de Servicios Públicos de Santa Marta",
    shortName: "ESSMAR",
    type: "utility",
    totalReports: 89,
    pendingReports: 15,
    inProgressReports: 24,
    resolvedReports: 50
  },
  {
    id: "ent-003",
    name: "Empresa de Obras Públicas",
    shortName: "EMPORECA",
    type: "government",
    totalReports: 45,
    pendingReports: 8,
    inProgressReports: 12,
    resolvedReports: 25
  },
  {
    id: "ent-004",
    name: "Alcaldía de Santa Rosa",
    shortName: "Alcaldía",
    type: "government",
    totalReports: 67,
    pendingReports: 10,
    inProgressReports: 20,
    resolvedReports: 37
  }
]

// ==================
// ZONAS (CHEC)
// ==================
export const mockZones: Zone[] = [
  { id: "zone-001", name: "Norte", entityId: "ent-001", totalReports: 45, operators: 3 },
  { id: "zone-002", name: "Sur", entityId: "ent-001", totalReports: 32, operators: 2 },
  { id: "zone-003", name: "Centro", entityId: "ent-001", totalReports: 50, operators: 4 },
  { id: "zone-004", name: "Este", entityId: "ent-001", totalReports: 23, operators: 2 }
]

// ==================
// EVENTOS
// ==================
export const mockEvents: Event[] = [
  {
    id: "evt-001",
    title: "Corte de agua sector norte",
    description: "Mantenimiento programado del acueducto. Se suspenderá el servicio temporalmente.",
    type: "urgente",
    entityId: "ent-002",
    entityName: "ESSMAR",
    startDate: "2024-04-10T08:00:00Z",
    endDate: "2024-04-10T23:59:00Z",
    isActive: true
  },
  {
    id: "evt-002",
    title: "Festival de la Biblioteca",
    description: "Celebración cultural con actividades para toda la familia en la Biblioteca Municipal.",
    type: "civico",
    entityId: "ent-004",
    entityName: "Alcaldía",
    startDate: "2024-04-15T09:00:00Z",
    endDate: "2024-04-22T18:00:00Z",
    location: "Biblioteca Municipal",
    isActive: true
  },
  {
    id: "evt-003",
    title: "Domingos de Cena",
    description: "Promoción especial en cenas familiares todos los domingos de abril.",
    type: "comercial",
    entityId: "com-001",
    entityName: "Restaurant El Patrón",
    startDate: "2024-04-01T17:00:00Z",
    endDate: "2024-04-30T22:00:00Z",
    location: "Calle 50 #23-45",
    price: "$5 USD",
    isActive: true
  },
  {
    id: "evt-004",
    title: "Jornada de Vacunación",
    description: "Vacunación gratuita para niños menores de 5 años en todos los centros de salud.",
    type: "servicio",
    entityId: "ent-004",
    entityName: "Alcaldía",
    startDate: "2024-04-12T07:00:00Z",
    endDate: "2024-04-12T16:00:00Z",
    location: "Centros de salud municipales",
    isActive: true
  }
]

// ==================
// USUARIOS
// ==================
export const mockUsers: User[] = [
  {
    id: "usr-001",
    name: "María García",
    email: "maria.garcia@email.com",
    role: "citizen",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100",
    reportsCreated: 12,
    reportsResolved: 0
  },
  {
    id: "usr-002",
    name: "Carlos Rodríguez",
    email: "carlos.rodriguez@email.com",
    role: "citizen",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
    reportsCreated: 8,
    reportsResolved: 0
  },
  {
    id: "usr-003",
    name: "Ana Martínez",
    email: "ana.martinez@email.com",
    role: "citizen",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100",
    reportsCreated: 5,
    reportsResolved: 0
  },
  {
    id: "usr-004",
    name: "Luis Hernández",
    email: "luis.hernandez@email.com",
    role: "citizen",
    reportsCreated: 3,
    reportsResolved: 0
  },
  {
    id: "usr-005",
    name: "Pedro Sánchez",
    email: "pedro.sanchez@chec.com",
    role: "operator",
    entityId: "ent-001",
    zoneId: "zone-001",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100",
    reportsCreated: 0,
    reportsResolved: 45
  },
  {
    id: "usr-006",
    name: "Juan López",
    email: "juan.lopez@emporeca.gov",
    role: "operator",
    entityId: "ent-003",
    zoneId: "zone-003",
    reportsCreated: 0,
    reportsResolved: 32
  },
  {
    id: "usr-007",
    name: "Roberto Díaz",
    email: "roberto.diaz@essmar.com",
    role: "operator",
    entityId: "ent-002",
    zoneId: "zone-003",
    reportsCreated: 0,
    reportsResolved: 28
  },
  {
    id: "usr-admin",
    name: "Admin CHEC",
    email: "admin@chec.com",
    role: "admin",
    entityId: "ent-001",
    reportsCreated: 0,
    reportsResolved: 0
  },
  {
    id: "usr-ally",
    name: "Coordinador Alcaldía",
    email: "eventos@alcaldia.gov",
    role: "ally",
    entityId: "ent-004",
    reportsCreated: 0,
    reportsResolved: 0
  }
]

// ==================
// STATS HELPERS
// ==================
export const globalStats = {
  totalReports: mockReports.length,
  pendingReports: mockReports.filter(r => r.status === "pendiente").length,
  inProgressReports: mockReports.filter(r => r.status === "en-proceso").length,
  resolvedReports: mockReports.filter(r => r.status === "resuelto").length,
  totalEntities: mockEntities.length,
  totalEvents: mockEvents.length,
  activeEvents: mockEvents.filter(e => e.isActive).length
}

export const getReportsByEntity = (entityId: string) => 
  mockReports.filter(r => r.entityId === entityId)

export const getReportsByZone = (zone: string) => 
  mockReports.filter(r => r.zone === zone)

export const getReportsByStatus = (status: ReportStatus) => 
  mockReports.filter(r => r.status === status)

export const getEventsByType = (type: EventType) => 
  mockEvents.filter(e => e.type === type)

export const getEntityById = (id: string) => 
  mockEntities.find(e => e.id === id)

export const getUserById = (id: string) => 
  mockUsers.find(u => u.id === id)

// Priority badge colors
export const priorityColors: Record<ReportPriority, { bg: string; text: string }> = {
  alta: { bg: "bg-destructive/10", text: "text-destructive" },
  media: { bg: "bg-secondary/10", text: "text-secondary" },
  baja: { bg: "bg-primary/10", text: "text-primary" }
}

// Status badge colors
export const statusColors: Record<ReportStatus, { bg: string; text: string; label: string }> = {
  pendiente: { bg: "bg-amber-100", text: "text-amber-700", label: "Pendiente" },
  "en-proceso": { bg: "bg-blue-100", text: "text-blue-700", label: "En Proceso" },
  resuelto: { bg: "bg-green-100", text: "text-green-700", label: "Resuelto" }
}

// Event type icons and colors
export const eventTypeConfig: Record<EventType, { icon: string; bg: string; text: string; label: string }> = {
  urgente: { icon: "warning", bg: "bg-destructive", text: "text-destructive-foreground", label: "URGENTE" },
  civico: { icon: "account_balance", bg: "bg-primary", text: "text-primary-foreground", label: "CÍVICO" },
  comercial: { icon: "storefront", bg: "bg-secondary", text: "text-secondary-foreground", label: "COMERCIAL" },
  servicio: { icon: "handyman", bg: "bg-muted", text: "text-muted-foreground", label: "SERVICIO" }
}
