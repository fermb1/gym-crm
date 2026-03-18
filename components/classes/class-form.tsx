"use client"

// BACKEND TODO: POST /api/classes (crear) o PUT /api/classes/:id (editar)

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
import { Checkbox } from "@/components/ui/checkbox"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { useGymStore } from "@/lib/store"
import type { GymClass, ClassCategory } from "@/lib/types"

const diasSemana = ["Lun", "Mar", "Mie", "Jue", "Vie", "Sab", "Dom"]

const categorias: { value: ClassCategory; label: string }[] = [
  { value: "musculacion", label: "Musculacion" },
  { value: "cardio", label: "Cardio" },
  { value: "yoga", label: "Yoga" },
  { value: "funcional", label: "Funcional" },
  { value: "boxeo", label: "Boxeo" },
  { value: "spinning", label: "Spinning" },
]

const classSchema = z.object({
  nombre: z.string().min(2, "Minimo 2 caracteres"),
  categoria: z.enum([
    "musculacion",
    "cardio",
    "yoga",
    "funcional",
    "boxeo",
    "spinning",
  ]),
  entrenadorId: z.string().min(1, "Selecciona un entrenador"),
  horario: z.string().min(1, "Horario requerido"),
  dias: z.array(z.string()).min(1, "Selecciona al menos un dia"),
  capacidad: z.coerce.number().min(1, "Minimo 1 persona"),
})

type ClassFormData = z.infer<typeof classSchema>

interface ClassFormProps {
  gymClass?: GymClass
  onSuccess: () => void
  onCancel: () => void
}

export function ClassForm({ gymClass, onSuccess, onCancel }: ClassFormProps) {
  const trainers = useGymStore((s) => s.trainers)
  const addClass = useGymStore((s) => s.addClass)
  const updateClass = useGymStore((s) => s.updateClass)
  const activeTrainers = trainers.filter((t) => t.estado === "activo")

  const form = useForm<ClassFormData>({
    resolver: zodResolver(classSchema),
    defaultValues: gymClass
      ? {
          nombre: gymClass.nombre,
          categoria: gymClass.categoria,
          entrenadorId: gymClass.entrenadorId,
          horario: gymClass.horario,
          dias: gymClass.dias,
          capacidad: gymClass.capacidad,
        }
      : {
          nombre: "",
          categoria: "funcional",
          entrenadorId: "",
          horario: "",
          dias: [],
          capacidad: 20,
        },
  })

  function onSubmit(data: ClassFormData) {
    if (gymClass) {
      updateClass(gymClass.id, data)
    } else {
      const newClass: GymClass = {
        ...data,
        id: `cls-${Date.now()}`,
        inscritos: 0,
        activa: true,
      }
      addClass(newClass)
    }
    onSuccess()
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="nombre"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nombre de la Clase</FormLabel>
              <FormControl>
                <Input placeholder="CrossFit Intenso" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="categoria"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Categoria</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {categorias.map((cat) => (
                      <SelectItem key={cat.value} value={cat.value}>
                        {cat.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="entrenadorId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Entrenador</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {activeTrainers.map((t) => (
                      <SelectItem key={t.id} value={t.id}>
                        {t.nombre} {t.apellido}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="horario"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Horario</FormLabel>
                <FormControl>
                  <Input placeholder="07:00 - 08:00" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="capacidad"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Capacidad</FormLabel>
                <FormControl>
                  <Input type="number" min={1} {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {/* Dias */}
        <FormField
          control={form.control}
          name="dias"
          render={() => (
            <FormItem>
              <FormLabel>Dias</FormLabel>
              <div className="flex flex-wrap gap-3">
                {diasSemana.map((dia) => (
                  <FormField
                    key={dia}
                    control={form.control}
                    name="dias"
                    render={({ field }) => (
                      <FormItem className="flex items-center gap-2">
                        <FormControl>
                          <Checkbox
                            checked={field.value?.includes(dia)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                field.onChange([...field.value, dia])
                              } else {
                                field.onChange(
                                  field.value?.filter((d: string) => d !== dia)
                                )
                              }
                            }}
                          />
                        </FormControl>
                        <FormLabel className="text-sm font-normal">
                          {dia}
                        </FormLabel>
                      </FormItem>
                    )}
                  />
                ))}
              </div>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex items-center justify-end gap-3 pt-2">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancelar
          </Button>
          <Button type="submit">
            {gymClass ? "Guardar Cambios" : "Crear Clase"}
          </Button>
        </div>
      </form>
    </Form>
  )
}
