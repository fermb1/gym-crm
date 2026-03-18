"use client"

import { useState } from "react"
import { useGymStore } from "@/lib/store"
import { DataTable } from "@/components/data-table"
import { TrainerForm } from "@/components/trainers/trainer-form"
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
import type { Trainer } from "@/lib/types"

export default function EntrenadoresPage() {
  const trainers = useGymStore((s) => s.trainers)
  const deleteTrainer = useGymStore((s) => s.deleteTrainer)

  const [formOpen, setFormOpen] = useState(false)
  const [editingTrainer, setEditingTrainer] = useState<Trainer | undefined>()
  const [deleteTarget, setDeleteTarget] = useState<Trainer | null>(null)

  return (
    <RoleGuard allowedRoles={["admin"]}>
      <div className="space-y-6 p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Entrenadores</h1>
            <p className="text-sm text-muted-foreground">
              Gestiona el equipo de entrenadores
            </p>
          </div>
          <Button
            onClick={() => {
              setEditingTrainer(undefined)
              setFormOpen(true)
            }}
          >
            <Plus className="mr-2 size-4" />
            Nuevo Entrenador
          </Button>
        </div>

        <DataTable
          data={trainers}
          searchPlaceholder="Buscar entrenador..."
          searchKeys={["nombre", "apellido", "email", "especialidad"]}
          filters={[
            {
              key: "estado",
              label: "Estado",
              options: [
                { value: "activo", label: "Activo" },
                { value: "inactivo", label: "Inactivo" },
              ],
            },
          ]}
          columns={[
            {
              key: "nombre",
              label: "Nombre",
              sortable: true,
              render: (t) => (
                <div className="flex items-center gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                    {t.nombre.charAt(0)}
                    {t.apellido.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">
                      {t.nombre} {t.apellido}
                    </p>
                    <p className="text-xs text-muted-foreground">{t.email}</p>
                  </div>
                </div>
              ),
            },
            {
              key: "especialidad",
              label: "Especialidad",
              render: (t) => (
                <span className="text-sm text-foreground">
                  {t.especialidad}
                </span>
              ),
            },
            {
              key: "clasesAsignadas",
              label: "Clases",
              sortable: true,
              render: (t) => (
                <span className="text-sm font-medium text-foreground">
                  {t.clasesAsignadas}
                </span>
              ),
            },
            {
              key: "fechaContratacion",
              label: "Contratacion",
              sortable: true,
            },
            {
              key: "estado",
              label: "Estado",
              render: (t) => (
                <Badge
                  variant="outline"
                  className={
                    t.estado === "activo"
                      ? "bg-primary/10 text-primary border-primary/20"
                      : "bg-muted text-muted-foreground border-border"
                  }
                >
                  {t.estado === "activo" ? "Activo" : "Inactivo"}
                </Badge>
              ),
            },
          ]}
          actions={(t) => (
            <div className="flex items-center justify-end gap-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => {
                  setEditingTrainer(t)
                  setFormOpen(true)
                }}
                aria-label="Editar entrenador"
              >
                <Pencil className="size-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setDeleteTarget(t)}
                aria-label="Eliminar entrenador"
                className="text-destructive hover:text-destructive"
              >
                <Trash2 className="size-4" />
              </Button>
            </div>
          )}
        />

        <Dialog open={formOpen} onOpenChange={setFormOpen}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>
                {editingTrainer ? "Editar Entrenador" : "Nuevo Entrenador"}
              </DialogTitle>
            </DialogHeader>
            <TrainerForm
              trainer={editingTrainer}
              onSuccess={() => setFormOpen(false)}
              onCancel={() => setFormOpen(false)}
            />
          </DialogContent>
        </Dialog>

        <AlertDialog
          open={!!deleteTarget}
          onOpenChange={() => setDeleteTarget(null)}
        >
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Eliminar Entrenador</AlertDialogTitle>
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
                    deleteTrainer(deleteTarget.id)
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
