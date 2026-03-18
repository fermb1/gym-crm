"use client"

import { RoleGuard } from "@/components/role-guard"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useGymStore } from "@/lib/store"
import { Users, Dumbbell, CalendarDays, CreditCard, Shield } from "lucide-react"

// ============================================
// PAGINA DE STAFF / ADMINISTRACION
// ============================================
// Esta pagina muestra un resumen del sistema y accesos rapidos.
// Solo visible para el rol "admin".

export default function StaffPage() {
  const members = useGymStore((s) => s.members)
  const trainers = useGymStore((s) => s.trainers)
  const classes = useGymStore((s) => s.classes)
  const payments = useGymStore((s) => s.payments)

  const activeMembers = members.filter((m) => m.estado === "activo").length
  const activeTrainers = trainers.filter((t) => t.estado === "activo").length
  const activeClasses = classes.filter((c) => c.activa).length
  const pendingPayments = payments.filter((p) => p.estado === "pendiente").length
  const overduePayments = payments.filter((p) => p.estado === "vencido").length

  const summaryCards = [
    {
      label: "Miembros Activos",
      value: activeMembers,
      total: members.length,
      icon: Users,
    },
    {
      label: "Entrenadores Activos",
      value: activeTrainers,
      total: trainers.length,
      icon: Dumbbell,
    },
    {
      label: "Clases Activas",
      value: activeClasses,
      total: classes.length,
      icon: CalendarDays,
    },
    {
      label: "Pagos Pendientes",
      value: pendingPayments,
      total: payments.length,
      icon: CreditCard,
      warning: true,
    },
  ]

  return (
    <RoleGuard allowedRoles={["admin"]}>
      <div className="space-y-6 p-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Administracion del Sistema
          </h1>
          <p className="text-sm text-muted-foreground">
            Vista general del estado del gimnasio
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {summaryCards.map((card) => {
            const Icon = card.icon
            return (
              <Card key={card.label}>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {card.label}
                  </CardTitle>
                  <div
                    className={
                      card.warning
                        ? "flex size-9 items-center justify-center rounded-lg bg-warning/10 text-warning"
                        : "flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary"
                    }
                  >
                    <Icon className="size-5" />
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-foreground">
                    {card.value}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    de {card.total} en total
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Alertas */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base text-foreground">
              <Shield className="size-5 text-primary" />
              Alertas del Sistema
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {overduePayments > 0 && (
              <div className="flex items-center justify-between rounded-lg border border-destructive/20 bg-destructive/5 p-3">
                <div>
                  <p className="text-sm font-medium text-foreground">
                    Pagos vencidos
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Hay {overduePayments} pago{overduePayments > 1 ? "s" : ""}{" "}
                    vencido{overduePayments > 1 ? "s" : ""} sin resolver
                  </p>
                </div>
                <Badge className="bg-destructive text-destructive-foreground">
                  Urgente
                </Badge>
              </div>
            )}
            {pendingPayments > 0 && (
              <div className="flex items-center justify-between rounded-lg border border-warning/20 bg-warning/5 p-3">
                <div>
                  <p className="text-sm font-medium text-foreground">
                    Pagos pendientes
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Hay {pendingPayments} pago{pendingPayments > 1 ? "s" : ""}{" "}
                    pendiente{pendingPayments > 1 ? "s" : ""} por confirmar
                  </p>
                </div>
                <Badge
                  variant="outline"
                  className="bg-warning/10 text-warning-foreground border-warning/20"
                >
                  Atencion
                </Badge>
              </div>
            )}
            {overduePayments === 0 && pendingPayments === 0 && (
              <p className="text-sm text-muted-foreground">
                No hay alertas activas. Todo esta en orden.
              </p>
            )}
          </CardContent>
        </Card>

        {/* Info del sistema */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base text-foreground">
              Informacion del Sistema
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Version</p>
                <p className="text-sm font-medium text-foreground">GymFit v1.0.0</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Ultima actualizacion</p>
                <p className="text-sm font-medium text-foreground">23 Feb 2026</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Base de datos</p>
                <p className="text-sm font-medium text-foreground">
                  <Badge variant="outline" className="bg-warning/10 text-warning-foreground border-warning/20">
                    Mock Data
                  </Badge>
                  {" - Conecta tu backend"}
                </p>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Autenticacion</p>
                <p className="text-sm font-medium text-foreground">
                  <Badge variant="outline" className="bg-warning/10 text-warning-foreground border-warning/20">
                    Demo
                  </Badge>
                  {" - Implementa auth real"}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </RoleGuard>
  )
}
