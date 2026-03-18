// ============================================
// DATOS MOCK - Administracion de Gimnasio
// ============================================
// BACKEND TODO: Reemplaza cada export con un fetch a tu API.
// Por ejemplo, en vez de importar `mockMembers`, haz un fetch:
//   const members = await fetch('/api/members').then(r => r.json())
//
// Cada seccion tiene un comentario indicando la ruta API sugerida.

import type {
  Member,
  GymClass,
  Payment,
  Plan,
  Trainer,
  DashboardMetrics,
  MonthlyRevenue,
  MembershipDistribution,
  AttendanceData,
  User,
} from "./types"

// -------------------------------------------
// USUARIO LOGUEADO
// BACKEND TODO: GET /api/auth/me
// -------------------------------------------
export const mockCurrentUser: User = {
  id: "usr-001",
  nombre: "Carlos Admin",
  email: "carlos@gymfit.com",
  rol: "admin",
}

// -------------------------------------------
// METRICAS DEL DASHBOARD
// BACKEND TODO: GET /api/dashboard/metrics
// -------------------------------------------
export const mockDashboardMetrics: DashboardMetrics = {
  totalMiembros: 487,
  miembrosActivos: 342,
  ingresosMes: 285000,
  clasesHoy: 12,
  membresiasPorVencer: 28,
  nuevosMiembrosMes: 34,
  tasaRetencion: 87.5,
  ocupacionPromedio: 72,
}

// -------------------------------------------
// INGRESOS MENSUALES
// BACKEND TODO: GET /api/dashboard/revenue?year=2026
// -------------------------------------------
export const mockMonthlyRevenue: MonthlyRevenue[] = [
  { mes: "Ene", ingresos: 245000, gastos: 180000 },
  { mes: "Feb", ingresos: 260000, gastos: 175000 },
  { mes: "Mar", ingresos: 258000, gastos: 182000 },
  { mes: "Abr", ingresos: 270000, gastos: 178000 },
  { mes: "May", ingresos: 290000, gastos: 185000 },
  { mes: "Jun", ingresos: 285000, gastos: 190000 },
  { mes: "Jul", ingresos: 310000, gastos: 195000 },
  { mes: "Ago", ingresos: 305000, gastos: 188000 },
  { mes: "Sep", ingresos: 295000, gastos: 192000 },
  { mes: "Oct", ingresos: 315000, gastos: 198000 },
  { mes: "Nov", ingresos: 325000, gastos: 205000 },
  { mes: "Dic", ingresos: 285000, gastos: 200000 },
]

// -------------------------------------------
// DISTRIBUCION DE MEMBRESIAS
// BACKEND TODO: GET /api/dashboard/memberships-distribution
// -------------------------------------------
export const mockMembershipDistribution: MembershipDistribution[] = [
  { plan: "Basico", cantidad: 120, fill: "var(--color-chart-1)" },
  { plan: "Premium", cantidad: 185, fill: "var(--color-chart-2)" },
  { plan: "VIP", cantidad: 37, fill: "var(--color-chart-3)" },
  { plan: "Estudiante", cantidad: 95, fill: "var(--color-chart-5)" },
]

// -------------------------------------------
// ASISTENCIA SEMANAL
// BACKEND TODO: GET /api/dashboard/attendance?period=week
// -------------------------------------------
export const mockAttendanceData: AttendanceData[] = [
  { dia: "Lun", asistencia: 145 },
  { dia: "Mar", asistencia: 132 },
  { dia: "Mie", asistencia: 168 },
  { dia: "Jue", asistencia: 152 },
  { dia: "Vie", asistencia: 178 },
  { dia: "Sab", asistencia: 195 },
  { dia: "Dom", asistencia: 89 },
]

// -------------------------------------------
// MIEMBROS
// BACKEND TODO: GET /api/members
// -------------------------------------------
export const mockMembers: Member[] = [
  {
    id: "m-001",
    nombre: "Ana",
    apellido: "Martinez",
    email: "ana.martinez@email.com",
    telefono: "+52 55 1234 5678",
    fechaRegistro: "2025-03-15",
    estado: "activo",
    planId: "plan-002",
    fechaVencimiento: "2026-03-15",
    notas: "Interesada en clases de yoga",
  },
  {
    id: "m-002",
    nombre: "Roberto",
    apellido: "Garcia",
    email: "roberto.garcia@email.com",
    telefono: "+52 55 2345 6789",
    fechaRegistro: "2025-01-10",
    estado: "activo",
    planId: "plan-001",
    fechaVencimiento: "2026-01-10",
  },
  {
    id: "m-003",
    nombre: "Laura",
    apellido: "Hernandez",
    email: "laura.h@email.com",
    telefono: "+52 55 3456 7890",
    fechaRegistro: "2025-06-20",
    estado: "pendiente",
    planId: "plan-003",
    fechaVencimiento: "2025-12-20",
  },
  {
    id: "m-004",
    nombre: "Miguel",
    apellido: "Lopez",
    email: "miguel.lopez@email.com",
    telefono: "+52 55 4567 8901",
    fechaRegistro: "2024-11-05",
    estado: "inactivo",
    planId: "plan-001",
    fechaVencimiento: "2025-11-05",
  },
  {
    id: "m-005",
    nombre: "Sofia",
    apellido: "Ramirez",
    email: "sofia.r@email.com",
    telefono: "+52 55 5678 9012",
    fechaRegistro: "2025-08-12",
    estado: "activo",
    planId: "plan-002",
    fechaVencimiento: "2026-08-12",
  },
  {
    id: "m-006",
    nombre: "Diego",
    apellido: "Torres",
    email: "diego.t@email.com",
    telefono: "+52 55 6789 0123",
    fechaRegistro: "2025-02-28",
    estado: "congelado",
    planId: "plan-003",
    fechaVencimiento: "2026-02-28",
    notas: "Congelamiento por lesion - vuelve en marzo",
  },
  {
    id: "m-007",
    nombre: "Valentina",
    apellido: "Flores",
    email: "val.flores@email.com",
    telefono: "+52 55 7890 1234",
    fechaRegistro: "2025-09-01",
    estado: "activo",
    planId: "plan-004",
    fechaVencimiento: "2026-09-01",
  },
  {
    id: "m-008",
    nombre: "Andres",
    apellido: "Morales",
    email: "andres.m@email.com",
    telefono: "+52 55 8901 2345",
    fechaRegistro: "2025-04-18",
    estado: "activo",
    planId: "plan-002",
    fechaVencimiento: "2026-04-18",
  },
  {
    id: "m-009",
    nombre: "Camila",
    apellido: "Diaz",
    email: "camila.diaz@email.com",
    telefono: "+52 55 9012 3456",
    fechaRegistro: "2025-07-22",
    estado: "pendiente",
    planId: "plan-001",
    fechaVencimiento: "2026-01-22",
  },
  {
    id: "m-010",
    nombre: "Fernando",
    apellido: "Reyes",
    email: "fer.reyes@email.com",
    telefono: "+52 55 0123 4567",
    fechaRegistro: "2025-05-30",
    estado: "activo",
    planId: "plan-002",
    fechaVencimiento: "2026-05-30",
  },
]

// -------------------------------------------
// CLASES
// BACKEND TODO: GET /api/classes
// -------------------------------------------
export const mockClasses: GymClass[] = [
  {
    id: "cls-001",
    nombre: "CrossFit Intenso",
    categoria: "funcional",
    entrenadorId: "t-001",
    horario: "07:00 - 08:00",
    dias: ["Lun", "Mie", "Vie"],
    capacidad: 20,
    inscritos: 18,
    activa: true,
  },
  {
    id: "cls-002",
    nombre: "Yoga Flow",
    categoria: "yoga",
    entrenadorId: "t-002",
    horario: "09:00 - 10:00",
    dias: ["Mar", "Jue"],
    capacidad: 15,
    inscritos: 12,
    activa: true,
  },
  {
    id: "cls-003",
    nombre: "Spinning Power",
    categoria: "spinning",
    entrenadorId: "t-003",
    horario: "18:00 - 19:00",
    dias: ["Lun", "Mie", "Vie"],
    capacidad: 25,
    inscritos: 25,
    activa: true,
  },
  {
    id: "cls-004",
    nombre: "Box Training",
    categoria: "boxeo",
    entrenadorId: "t-001",
    horario: "10:00 - 11:00",
    dias: ["Mar", "Jue", "Sab"],
    capacidad: 15,
    inscritos: 10,
    activa: true,
  },
  {
    id: "cls-005",
    nombre: "HIIT Cardio",
    categoria: "cardio",
    entrenadorId: "t-004",
    horario: "17:00 - 18:00",
    dias: ["Lun", "Mie", "Vie"],
    capacidad: 30,
    inscritos: 22,
    activa: true,
  },
  {
    id: "cls-006",
    nombre: "Musculacion Avanzada",
    categoria: "musculacion",
    entrenadorId: "t-001",
    horario: "08:00 - 09:30",
    dias: ["Lun", "Mar", "Mie", "Jue", "Vie"],
    capacidad: 12,
    inscritos: 8,
    activa: true,
  },
  {
    id: "cls-007",
    nombre: "Yoga Restaurativo",
    categoria: "yoga",
    entrenadorId: "t-002",
    horario: "19:00 - 20:00",
    dias: ["Lun", "Vie"],
    capacidad: 15,
    inscritos: 5,
    activa: false,
  },
]

// -------------------------------------------
// PAGOS
// BACKEND TODO: GET /api/payments
// -------------------------------------------
export const mockPayments: Payment[] = [
  {
    id: "pay-001",
    miembroId: "m-001",
    miembroNombre: "Ana Martinez",
    monto: 899,
    fecha: "2026-02-01",
    estado: "pagado",
    metodo: "tarjeta",
    planNombre: "Premium",
    concepto: "Mensualidad Febrero",
  },
  {
    id: "pay-002",
    miembroId: "m-002",
    miembroNombre: "Roberto Garcia",
    monto: 499,
    fecha: "2026-02-01",
    estado: "pagado",
    metodo: "efectivo",
    planNombre: "Basico",
    concepto: "Mensualidad Febrero",
  },
  {
    id: "pay-003",
    miembroId: "m-003",
    miembroNombre: "Laura Hernandez",
    monto: 1499,
    fecha: "2026-02-03",
    estado: "pendiente",
    metodo: "transferencia",
    planNombre: "VIP",
    concepto: "Mensualidad Febrero",
  },
  {
    id: "pay-004",
    miembroId: "m-004",
    miembroNombre: "Miguel Lopez",
    monto: 499,
    fecha: "2026-01-15",
    estado: "vencido",
    metodo: "tarjeta",
    planNombre: "Basico",
    concepto: "Mensualidad Enero",
  },
  {
    id: "pay-005",
    miembroId: "m-005",
    miembroNombre: "Sofia Ramirez",
    monto: 899,
    fecha: "2026-02-10",
    estado: "pagado",
    metodo: "transferencia",
    planNombre: "Premium",
    concepto: "Mensualidad Febrero",
  },
  {
    id: "pay-006",
    miembroId: "m-007",
    miembroNombre: "Valentina Flores",
    monto: 349,
    fecha: "2026-02-05",
    estado: "pagado",
    metodo: "tarjeta",
    planNombre: "Estudiante",
    concepto: "Mensualidad Febrero",
  },
  {
    id: "pay-007",
    miembroId: "m-008",
    miembroNombre: "Andres Morales",
    monto: 899,
    fecha: "2026-02-12",
    estado: "cancelado",
    metodo: "efectivo",
    planNombre: "Premium",
    concepto: "Mensualidad Febrero",
  },
  {
    id: "pay-008",
    miembroId: "m-010",
    miembroNombre: "Fernando Reyes",
    monto: 899,
    fecha: "2026-02-15",
    estado: "pagado",
    metodo: "tarjeta",
    planNombre: "Premium",
    concepto: "Mensualidad Febrero",
  },
]

// -------------------------------------------
// PLANES
// BACKEND TODO: GET /api/plans
// -------------------------------------------
export const mockPlans: Plan[] = [
  {
    id: "plan-001",
    nombre: "Basico",
    precio: 499,
    duracionMeses: 1,
    descripcion: "Acceso a sala de musculacion y cardio",
    activo: true,
    beneficios: [
      "Acceso a sala de pesas",
      "Cardio ilimitado",
      "Vestidores y duchas",
    ],
  },
  {
    id: "plan-002",
    nombre: "Premium",
    precio: 899,
    duracionMeses: 1,
    descripcion: "Acceso completo con clases grupales",
    activo: true,
    beneficios: [
      "Todo el plan Basico",
      "Clases grupales ilimitadas",
      "Acceso a piscina",
      "1 sesion con entrenador/mes",
    ],
  },
  {
    id: "plan-003",
    nombre: "VIP",
    precio: 1499,
    duracionMeses: 1,
    descripcion: "Acceso total con entrenador personal",
    activo: true,
    beneficios: [
      "Todo el plan Premium",
      "Entrenador personal 3x/semana",
      "Plan nutricional",
      "Acceso 24/7",
      "Toallas y candado gratis",
    ],
  },
  {
    id: "plan-004",
    nombre: "Estudiante",
    precio: 349,
    duracionMeses: 1,
    descripcion: "Plan especial para estudiantes con credencial vigente",
    activo: true,
    beneficios: [
      "Acceso a sala de pesas",
      "Cardio ilimitado",
      "Horario limitado (6am-2pm)",
    ],
  },
]

// -------------------------------------------
// ENTRENADORES
// BACKEND TODO: GET /api/trainers
// -------------------------------------------
export const mockTrainers: Trainer[] = [
  {
    id: "t-001",
    nombre: "Ricardo",
    apellido: "Mendez",
    email: "ricardo.m@gymfit.com",
    telefono: "+52 55 1111 2222",
    especialidad: "Funcional / Boxeo",
    clasesAsignadas: 3,
    estado: "activo",
    fechaContratacion: "2023-01-15",
  },
  {
    id: "t-002",
    nombre: "Patricia",
    apellido: "Navarro",
    email: "patricia.n@gymfit.com",
    telefono: "+52 55 3333 4444",
    especialidad: "Yoga / Pilates",
    clasesAsignadas: 2,
    estado: "activo",
    fechaContratacion: "2023-06-01",
  },
  {
    id: "t-003",
    nombre: "Javier",
    apellido: "Ortiz",
    email: "javier.o@gymfit.com",
    telefono: "+52 55 5555 6666",
    especialidad: "Spinning / Cardio",
    clasesAsignadas: 1,
    estado: "activo",
    fechaContratacion: "2024-02-10",
  },
  {
    id: "t-004",
    nombre: "Mariana",
    apellido: "Cruz",
    email: "mariana.c@gymfit.com",
    telefono: "+52 55 7777 8888",
    especialidad: "HIIT / Cardio",
    clasesAsignadas: 1,
    estado: "activo",
    fechaContratacion: "2024-08-20",
  },
  {
    id: "t-005",
    nombre: "Ernesto",
    apellido: "Vargas",
    email: "ernesto.v@gymfit.com",
    telefono: "+52 55 9999 0000",
    especialidad: "Musculacion",
    clasesAsignadas: 0,
    estado: "inactivo",
    fechaContratacion: "2022-05-01",
  },
]
