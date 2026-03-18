"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useGymStore } from "@/lib/store"
import { formatCurrency } from "@/lib/utils"
import { CalendarDays, Clock } from "lucide-react"

export function RecentActivity() {
  const payments = useGymStore((s) => s.payments)
  const recentPayments = payments.slice(0, 5)

  const statusStyles: Record<string, string> = {
    pagado: "bg-primary/10 text-primary border-primary/20",
    pendiente: "bg-warning/10 text-warning-foreground border-warning/20",
    vencido: "bg-destructive/10 text-destructive border-destructive/20",
    cancelado: "bg-muted text-muted-foreground border-border",
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base font-semibold text-foreground">
          Pagos Recientes
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {recentPayments.map((payment) => (
          <div
            key={payment.id}
            className="flex items-center justify-between rounded-lg border border-border p-3"
          >
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground">
                {payment.miembroNombre}
              </p>
              <p className="text-xs text-muted-foreground">
                {payment.concepto}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-foreground">
                {formatCurrency(payment.monto)}
              </span>
              <Badge
                variant="outline"
                className={statusStyles[payment.estado] ?? ""}
              >
                {payment.estado}
              </Badge>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

export function UpcomingClasses() {
  const classes = useGymStore((s) => s.classes)
  const trainers = useGymStore((s) => s.trainers)
  const activeClasses = classes.filter((c) => c.activa).slice(0, 5)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base font-semibold text-foreground">
          Clases de Hoy
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {activeClasses.map((cls) => {
          const trainer = trainers.find((t) => t.id === cls.entrenadorId)
          const occupancyPercent = Math.round(
            (cls.inscritos / cls.capacidad) * 100
          )
          return (
            <div
              key={cls.id}
              className="flex items-center gap-3 rounded-lg border border-border p-3"
            >
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <CalendarDays className="size-5" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">
                  {cls.nombre}
                </p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Clock className="size-3" />
                  <span>{cls.horario}</span>
                  {trainer && (
                    <>
                      <span>{"·"}</span>
                      <span>
                        {trainer.nombre} {trainer.apellido}
                      </span>
                    </>
                  )}
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-foreground">
                  {cls.inscritos}/{cls.capacidad}
                </p>
                <p
                  className={
                    occupancyPercent >= 90
                      ? "text-xs font-medium text-destructive"
                      : "text-xs text-muted-foreground"
                  }
                >
                  {occupancyPercent}% ocupado
                </p>
              </div>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
