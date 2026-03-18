"use client"

import { useState } from "react"
import { useGymStore } from "@/lib/store"
import { DataTable } from "@/components/data-table"
import { MemberForm } from "@/components/members/member-form"
import { RoleGuard } from "@/components/role-guard"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Plus, Pencil, Trash2 } from "lucide-react"
import type { Member, MemberStatus } from "@/lib/types"

const statusStyles: Record<MemberStatus, string> = {
  activo: "bg-primary/10 text-primary border-primary/20",
  inactivo: "bg-muted text-muted-foreground border-border",
  pendiente: "bg-warning/10 text-warning-foreground border-warning/20",
  congelado: "bg-chart-2/10 text-chart-2 border-chart-2/20",
}

const statusLabels: Record<MemberStatus, string> = {
  activo: "Activo",
  inactivo: "Inactivo",
  pendiente: "Pendiente",
  congelado: "Congelado",
}

export default function MiembrosPage() {
  const members = useGymStore((s) => s.members)
  const plans = useGymStore((s) => s.plans)
  const deleteMember = useGymStore((s) => s.deleteMember)

  const [formOpen, setFormOpen] = useState(false)
  const [editingMember, setEditingMember] = useState<Member | undefined>()
  const [deleteTarget, setDeleteTarget] = useState<Member | null>(null)

  function getPlanName(planId: string) {
    return plans.find((p) => p.id === planId)?.nombre ?? "Sin plan"
  }

  return (
    <RoleGuard allowedRoles={["admin", "recepcionista"]}>
      <div className="space-y-6 p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Miembros</h1>
            <p className="text-sm text-muted-foreground">
              Gestiona los miembros del gimnasio
            </p>
          </div>
          <Button
            onClick={() => {
              setEditingMember(undefined)
              setFormOpen(true)
            }}
          >
            <Plus className="mr-2 size-4" />
            Nuevo Miembro
          </Button>
        </div>

        <DataTable
          data={members}
          searchPlaceholder="Buscar por nombre o email..."
          searchKeys={["nombre", "apellido", "email"]}
          filters={[
            {
              key: "estado",
              label: "Estado",
              options: [
                { value: "activo", label: "Activo" },
                { value: "inactivo", label: "Inactivo" },
                { value: "pendiente", label: "Pendiente" },
                { value: "congelado", label: "Congelado" },
              ],
            },
            {
              key: "planId",
              label: "Plan",
              options: plans.map((p) => ({ value: p.id, label: p.nombre })),
            },
          ]}
          columns={[
            {
              key: "nombre",
              label: "Nombre",
              sortable: true,
              render: (m) => (
                <div>
                  <p className="font-medium text-foreground">
                    {m.nombre} {m.apellido}
                  </p>
                  <p className="text-xs text-muted-foreground">{m.email}</p>
                </div>
              ),
            },
            {
              key: "telefono",
              label: "Telefono",
            },
            {
              key: "planId",
              label: "Plan",
              render: (m) => (
                <span className="text-sm text-foreground">
                  {getPlanName(m.planId)}
                </span>
              ),
            },
            {
              key: "estado",
              label: "Estado",
              render: (m) => (
                <Badge variant="outline" className={statusStyles[m.estado]}>
                  {statusLabels[m.estado]}
                </Badge>
              ),
            },
            {
              key: "fechaVencimiento",
              label: "Vencimiento",
              sortable: true,
            },
          ]}
          actions={(m) => (
            <div className="flex items-center justify-end gap-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => {
                  setEditingMember(m)
                  setFormOpen(true)
                }}
                aria-label="Editar miembro"
              >
                <Pencil className="size-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setDeleteTarget(m)}
                aria-label="Eliminar miembro"
                className="text-destructive hover:text-destructive"
              >
                <Trash2 className="size-4" />
              </Button>
            </div>
          )}
        />

        {/* Form Dialog */}
        <Dialog open={formOpen} onOpenChange={setFormOpen}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>
                {editingMember ? "Editar Miembro" : "Nuevo Miembro"}
              </DialogTitle>
            </DialogHeader>
            <MemberForm
              member={editingMember}
              onSuccess={() => setFormOpen(false)}
              onCancel={() => setFormOpen(false)}
            />
          </DialogContent>
        </Dialog>

        {/* Delete Confirmation */}
        <AlertDialog
          open={!!deleteTarget}
          onOpenChange={() => setDeleteTarget(null)}
        >
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Eliminar Miembro</AlertDialogTitle>
              <AlertDialogDescription>
                {"¿Estas seguro de eliminar a "}
                <span className="font-semibold">
                  {deleteTarget?.nombre} {deleteTarget?.apellido}
                </span>
                {"? Esta accion no se puede deshacer."}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancelar</AlertDialogCancel>
              <AlertDialogAction
                onClick={() => {
                  if (deleteTarget) {
                    // BACKEND TODO: DELETE /api/members/:id
                    deleteMember(deleteTarget.id)
                    setDeleteTarget(null)
                  }
                }}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              >
                Eliminar
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </RoleGuard>
  )
}
