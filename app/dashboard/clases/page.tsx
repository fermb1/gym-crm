"use client"

import { useState } from "react"
import { useGymStore } from "@/lib/store"
import { DataTable } from "@/components/data-table"
import { ClassForm } from "@/components/classes/class-form"
import { RoleGuard } from "@/components/role-guard"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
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
import type { GymClass, ClassCategory } from "@/lib/types"

const categoryLabels: Record<ClassCategory, string> = {
  musculacion: "Musculacion",
  cardio: "Cardio",
  yoga: "Yoga",
  funcional: "Funcional",
  boxeo: "Boxeo",
  spinning: "Spinning",
}

const categoryColors: Record<ClassCategory, string> = {
  musculacion: "bg-chart-1/10 text-chart-1 border-chart-1/20",
  cardio: "bg-chart-5/10 text-chart-5 border-chart-5/20",
  yoga: "bg-chart-2/10 text-chart-2 border-chart-2/20",
  funcional: "bg-primary/10 text-primary border-primary/20",
  boxeo: "bg-chart-4/10 text-chart-4 border-chart-4/20",
  spinning: "bg-chart-3/10 text-chart-3 border-chart-3/20",
}

export default function ClasesPage() {
  const classes = useGymStore((s) => s.classes)
  const trainers = useGymStore((s) => s.trainers)
  const deleteClass = useGymStore((s) => s.deleteClass)
  const currentUser = useGymStore((s) => s.currentUser)

  const [formOpen, setFormOpen] = useState(false)
  const [editingClass, setEditingClass] = useState<GymClass | undefined>()
  const [deleteTarget, setDeleteTarget] = useState<GymClass | null>(null)

  function getTrainerName(id: string) {
    const t = trainers.find((tr) => tr.id === id)
    return t ? `${t.nombre} ${t.apellido}` : "Sin asignar"
  }

  const isReadOnly = currentUser.rol === "entrenador"

  return (
    <RoleGuard allowedRoles={["admin", "entrenador"]}>
      <div className="space-y-6 p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Clases</h1>
            <p className="text-sm text-muted-foreground">
              {isReadOnly
                ? "Vista de clases programadas"
                : "Administra las clases del gimnasio"}
            </p>
          </div>
          {!isReadOnly && (
            <Button
              onClick={() => {
                setEditingClass(undefined)
                setFormOpen(true)
              }}
            >
              <Plus className="mr-2 size-4" />
              Nueva Clase
            </Button>
          )}
        </div>

        <DataTable
          data={classes}
          searchPlaceholder="Buscar clase..."
          searchKeys={["nombre"]}
          filters={[
            {
              key: "categoria",
              label: "Categoria",
              options: Object.entries(categoryLabels).map(([v, l]) => ({
                value: v,
                label: l,
              })),
            },
            {
              key: "activa",
              label: "Estado",
              options: [
                { value: "true", label: "Activa" },
                { value: "false", label: "Inactiva" },
              ],
            },
          ]}
          columns={[
            {
              key: "nombre",
              label: "Clase",
              sortable: true,
              render: (c) => (
                <div>
                  <p className="font-medium text-foreground">{c.nombre}</p>
                  <p className="text-xs text-muted-foreground">
                    {c.dias.join(", ")} - {c.horario}
                  </p>
                </div>
              ),
            },
            {
              key: "categoria",
              label: "Categoria",
              render: (c) => (
                <Badge variant="outline" className={categoryColors[c.categoria]}>
                  {categoryLabels[c.categoria]}
                </Badge>
              ),
            },
            {
              key: "entrenadorId",
              label: "Entrenador",
              render: (c) => (
                <span className="text-sm text-foreground">
                  {getTrainerName(c.entrenadorId)}
                </span>
              ),
            },
            {
              key: "inscritos",
              label: "Ocupacion",
              render: (c) => {
                const pct = Math.round((c.inscritos / c.capacidad) * 100)
                return (
                  <div className="flex items-center gap-2">
                    <Progress value={pct} className="h-2 w-20" />
                    <span className="text-xs text-muted-foreground">
                      {c.inscritos}/{c.capacidad}
                    </span>
                  </div>
                )
              },
            },
            {
              key: "activa",
              label: "Estado",
              render: (c) => (
                <Badge
                  variant="outline"
                  className={
                    c.activa
                      ? "bg-primary/10 text-primary border-primary/20"
                      : "bg-muted text-muted-foreground border-border"
                  }
                >
                  {c.activa ? "Activa" : "Inactiva"}
                </Badge>
              ),
            },
          ]}
          actions={
            isReadOnly
              ? undefined
              : (c) => (
                  <div className="flex items-center justify-end gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => {
                        setEditingClass(c)
                        setFormOpen(true)
                      }}
                      aria-label="Editar clase"
                    >
                      <Pencil className="size-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setDeleteTarget(c)}
                      aria-label="Eliminar clase"
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                )
          }
        />

        <Dialog open={formOpen} onOpenChange={setFormOpen}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>
                {editingClass ? "Editar Clase" : "Nueva Clase"}
              </DialogTitle>
            </DialogHeader>
            <ClassForm
              gymClass={editingClass}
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
              <AlertDialogTitle>Eliminar Clase</AlertDialogTitle>
              <AlertDialogDescription>
                {"¿Estas seguro de eliminar "}
                <span className="font-semibold">{deleteTarget?.nombre}</span>
                {"? Esta accion no se puede deshacer."}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancelar</AlertDialogCancel>
              <AlertDialogAction
                onClick={() => {
                  if (deleteTarget) {
                    deleteClass(deleteTarget.id)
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
