// ============================================
// TIPOS GLOBALES - Administracion de Gimnasio
// ============================================
// BACKEND TODO: Reemplaza estos tipos si tu API devuelve campos diferentes.
// Estos tipos reflejan la estructura esperada de la BD.

export type Role = "admin" | "entrenador" | "recepcionista"

export interface User {
  id: string
  nombre: string
  email: string
  rol: Role
  avatar?: string
}

export type MemberStatus = "activo" | "inactivo" | "pendiente" | "congelado"

export interface Member {
  id: string
  nombre: string
  apellido: string
  email: string
  telefono: string
  fechaRegistro: string
  estado: MemberStatus
  planId: string
  fechaVencimiento: string
  foto?: string
  notas?: string
}

export type ClassCategory = "musculacion" | "cardio" | "yoga" | "funcional" | "boxeo" | "spinning"

export interface GymClass {
  id: string
  nombre: string
  categoria: ClassCategory
  entrenadorId: string
  horario: string
  dias: string[]
  capacidad: number
  inscritos: number
  activa: boolean
}

export type PaymentStatus = "pagado" | "pendiente" | "vencido" | "cancelado"
export type PaymentMethod = "tarjeta" | "transferencia"

export interface Payment {
  id: string
  miembroId: string
  miembroNombre: string
  monto: number
  fecha: string
  estado: PaymentStatus
  metodo: PaymentMethod
  planNombre: string
  concepto: string
}

export interface Plan {
  id: string
  nombre: string
  precio: number
  duracionMeses: number
  descripcion: string
  activo: boolean
  beneficios: string[]
}

export interface Trainer {
  id: string
  nombre: string
  apellido: string
  email: string
  telefono: string
  especialidad: string
  clasesAsignadas: number
  estado: "activo" | "inactivo"
  fechaContratacion: string
  foto?: string
}

export interface DashboardMetrics {
  totalMiembros: number
  miembrosActivos: number
  ingresosMes: number
  clasesHoy: number
  membresiasPorVencer: number
  nuevosMiembrosMes: number
  tasaRetencion: number
  ocupacionPromedio: number
}

export interface MonthlyRevenue {
  mes: string
  ingresos: number
  gastos: number
}

export interface MembershipDistribution {
  plan: string
  cantidad: number
  fill: string
}

export interface AttendanceData {
  dia: string
  asistencia: number
}

// Navegacion
export interface NavItem {
  label: string
  href: string
  icon: string
  roles: Role[]
}
