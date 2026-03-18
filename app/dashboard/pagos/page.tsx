"use client"

import { useState } from "react"
import { useGymStore } from "@/lib/store"
import { DataTable } from "@/components/data-table"
import { PaymentForm } from "@/components/payments/payment-form"
import { RoleGuard } from "@/components/role-guard"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Plus, Pencil } from "lucide-react"
import type { Payment, PaymentStatus, PaymentMethod } from "@/lib/types"
import { formatCurrency } from "@/lib/utils"

const statusStyles: Record<PaymentStatus, string> = {
  pagado: "bg-primary/10 text-primary border-primary/20",
  pendiente: "bg-warning/10 text-warning-foreground border-warning/20",
  vencido: "bg-destructive/10 text-destructive border-destructive/20",
  cancelado: "bg-muted text-muted-foreground border-border",
}

const metodLabels: Record<PaymentMethod, string> = {
  efectivo: "Efectivo",
  tarjeta: "Tarjeta",
  transferencia: "Transferencia",
}

export default function PagosPage() {
  const payments = useGymStore((s) => s.payments)

  const [formOpen, setFormOpen] = useState(false)
  const [editingPayment, setEditingPayment] = useState<Payment | undefined>()

  return (
    <RoleGuard allowedRoles={["admin", "recepcionista"]}>
      <div className="space-y-6 p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Pagos</h1>
            <p className="text-sm text-muted-foreground">
              Registro y seguimiento de pagos
            </p>
          </div>
          <Button
            onClick={() => {
              setEditingPayment(undefined)
              setFormOpen(true)
            }}
          >
            <Plus className="mr-2 size-4" />
            Nuevo Pago
          </Button>
        </div>

        <DataTable
          data={payments}
          searchPlaceholder="Buscar por miembro..."
          searchKeys={["miembroNombre", "concepto"]}
          filters={[
            {
              key: "estado",
              label: "Estado",
              options: [
                { value: "pagado", label: "Pagado" },
                { value: "pendiente", label: "Pendiente" },
                { value: "vencido", label: "Vencido" },
                { value: "cancelado", label: "Cancelado" },
              ],
            },
            {
              key: "metodo",
              label: "Metodo",
              options: [
                { value: "efectivo", label: "Efectivo" },
                { value: "tarjeta", label: "Tarjeta" },
                { value: "transferencia", label: "Transferencia" },
              ],
            },
          ]}
          columns={[
            {
              key: "miembroNombre",
              label: "Miembro",
              sortable: true,
              render: (p) => (
                <div>
                  <p className="font-medium text-foreground">
                    {p.miembroNombre}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {p.planNombre}
                  </p>
                </div>
              ),
            },
            {
              key: "concepto",
              label: "Concepto",
            },
            {
              key: "monto",
              label: "Monto",
              sortable: true,
              render: (p) => (
                <span className="font-semibold text-foreground">
                  {formatCurrency(p.monto)}
                </span>
              ),
            },
            {
              key: "fecha",
              label: "Fecha",
              sortable: true,
            },
            {
              key: "metodo",
              label: "Metodo",
              render: (p) => (
                <span className="text-sm text-foreground">
                  {metodLabels[p.metodo]}
                </span>
              ),
            },
            {
              key: "estado",
              label: "Estado",
              render: (p) => (
                <Badge variant="outline" className={statusStyles[p.estado]}>
                  {p.estado.charAt(0).toUpperCase() + p.estado.slice(1)}
                </Badge>
              ),
            },
          ]}
          actions={(p) => (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => {
                setEditingPayment(p)
                setFormOpen(true)
              }}
              aria-label="Editar pago"
            >
              <Pencil className="size-4" />
            </Button>
          )}
        />

        <Dialog open={formOpen} onOpenChange={setFormOpen}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>
                {editingPayment ? "Editar Pago" : "Nuevo Pago"}
              </DialogTitle>
            </DialogHeader>
            <PaymentForm
              payment={editingPayment}
              onSuccess={() => setFormOpen(false)}
              onCancel={() => setFormOpen(false)}
            />
          </DialogContent>
        </Dialog>
      </div>
    </RoleGuard>
  )
}
