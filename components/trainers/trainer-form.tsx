"use client"

// BACKEND TODO: POST /api/trainers (crear) o PUT /api/trainers/:id (editar)

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { useGymStore } from "@/lib/store"
import type { Trainer } from "@/lib/types"

const trainerSchema = z.object({
  nombre: z.string().min(2, "Minimo 2 caracteres"),
  apellido: z.string().min(2, "Minimo 2 caracteres"),
  email: z.string().email("Email invalido"),
  telefono: z.string().min(8, "Telefono invalido"),
  especialidad: z.string().min(2, "Especialidad requerida"),
  estado: z.enum(["activo", "inactivo"]),
})

type TrainerFormData = z.infer<typeof trainerSchema>

interface TrainerFormProps {
  trainer?: Trainer
  onSuccess: () => void
  onCancel: () => void
}

export function TrainerForm({ trainer, onSuccess, onCancel }: TrainerFormProps) {
  const addTrainer = useGymStore((s) => s.addTrainer)
  const updateTrainer = useGymStore((s) => s.updateTrainer)

  const form = useForm<TrainerFormData>({
    resolver: zodResolver(trainerSchema),
    defaultValues: trainer
      ? {
          nombre: trainer.nombre,
          apellido: trainer.apellido,
          email: trainer.email,
          telefono: trainer.telefono,
          especialidad: trainer.especialidad,
          estado: trainer.estado,
        }
      : {
          nombre: "",
          apellido: "",
          email: "",
          telefono: "",
          especialidad: "",
          estado: "activo" as const,
        },
  })

  function onSubmit(data: TrainerFormData) {
    if (trainer) {
      updateTrainer(trainer.id, data)
    } else {
      const newTrainer: Trainer = {
        ...data,
        id: `t-${Date.now()}`,
        clasesAsignadas: 0,
        fechaContratacion: new Date().toISOString().split("T")[0],
      }
      addTrainer(newTrainer)
    }
    onSuccess()
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="nombre"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nombre</FormLabel>
                <FormControl>
                  <Input placeholder="Ricardo" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="apellido"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Apellido</FormLabel>
                <FormControl>
                  <Input placeholder="Mendez" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input type="email" placeholder="ricardo@gymfit.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="telefono"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Telefono</FormLabel>
                <FormControl>
                  <Input placeholder="+52 55 1111 2222" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <FormField
          control={form.control}
          name="especialidad"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Especialidad</FormLabel>
              <FormControl>
                <Input placeholder="Funcional / Boxeo" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="estado"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Estado</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="activo">Activo</SelectItem>
                  <SelectItem value="inactivo">Inactivo</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex items-center justify-end gap-3 pt-2">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancelar
          </Button>
          <Button type="submit">
            {trainer ? "Guardar Cambios" : "Registrar Entrenador"}
          </Button>
        </div>
      </form>
    </Form>
  )
}
