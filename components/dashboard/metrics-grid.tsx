"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Users,
  UserCheck,
  DollarSign,
  CalendarDays,
  AlertTriangle,
  UserPlus,
  TrendingUp,
  Activity,
} from "lucide-react"
import { useGymStore } from "@/lib/store"
import { formatCurrency } from "@/lib/utils"

// Calcular métricas desde datos del store
export function MetricsGrid() {
  const members = useGymStore((s) => s.members)
  const payments = useGymStore((s) => s.payments)
  const classes = useGymStore((s) => s.classes)

  // Calcular métricas
  const totalMiembros = members.length
  const miembrosActivos = members.filter(m => m.estado === "activo").length
  const ingresosMes = payments
    .filter(p => {
      const date = new Date(p.fecha)
      const now = new Date()
      return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear()
    })
    .reduce((sum, p) => sum + p.monto, 0)
  const clasesHoy = classes.filter(c => c.activa).length // Aproximado
  const membresiasPorVencer = members.filter(m => {
    if (!m.fechaVencimiento) return false
    const venc = new Date(m.fechaVencimiento)
    const now = new Date()
    const diff = (venc.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
    return diff <= 7 && diff >= 0
  }).length
  const nuevosMiembrosMes = members.filter(m => {
    if (!m.fechaRegistro) return false
    const reg = new Date(m.fechaRegistro)
    const now = new Date()
    return reg.getMonth() === now.getMonth() && reg.getFullYear() === now.getFullYear()
  }).length
  const tasaRetencion = totalMiembros > 0 ? Math.round((miembrosActivos / totalMiembros) * 100) : 0
  const ocupacionPromedio = classes.length > 0 ? Math.round((classes.reduce((sum, c) => sum + (c.inscritos / c.capacidad), 0) / classes.length) * 100) : 0

  const metrics = [
    {
      label: "Total Miembros",
      value: totalMiembros,
      icon: Users,
      change: "+12%",
      description: "vs. mes anterior",
    },
    {
      label: "Miembros Activos",
      value: miembrosActivos,
      icon: UserCheck,
      change: "+5%",
      description: "vs. mes anterior",
    },
    {
      label: "Ingresos del Mes",
      value: formatCurrency(ingresosMes),
      icon: DollarSign,
      change: "+8.2%",
      description: "vs. mes anterior",
    },
    {
      label: "Clases Hoy",
      value: clasesHoy,
      icon: CalendarDays,
      change: "",
      description: "programadas",
    },
    {
      label: "Por Vencer",
      value: membresiasPorVencer,
      icon: AlertTriangle,
      change: "",
      description: "membresias en 7 dias",
      warning: membresiasPorVencer > 0,
    },
    {
      label: "Nuevos este Mes",
      value: nuevosMiembrosMes,
      icon: UserPlus,
      change: "+15%",
      description: "vs. mes anterior",
    },
    {
      label: "Tasa Retencion",
      value: `${tasaRetencion}%`,
      icon: TrendingUp,
      change: "+2.1%",
      description: "vs. mes anterior",
    },
    {
      label: "Ocupacion Promedio",
      value: `${ocupacionPromedio}%`,
      icon: Activity,
      change: "+3%",
      description: "de clases",
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {metrics.map((metric) => {
        const Icon = metric.icon
        return (
          <Card key={metric.label} className="relative overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {metric.label}
              </CardTitle>
              <div
                className={
                  metric.warning
                    ? "flex size-9 items-center justify-center rounded-lg bg-warning/10 text-warning"
                    : "flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary"
                }
              >
                <Icon className="size-5" />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-foreground">{metric.value}</p>
              <div className="mt-1 flex items-center gap-1.5">
                {metric.change && (
                  <span className="text-xs font-medium text-primary">
                    {metric.change}
                  </span>
                )}
                <span className="text-xs text-muted-foreground">
                  {metric.description}
                </span>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
