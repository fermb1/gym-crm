"use client"

// ============================================
// FORMULARIO DE MIEMBRO
// ============================================
// BACKEND TODO: Al enviar este form, haz POST /api/members (crear)
// o PUT /api/members/:id (editar).
// Los datos del formulario ya estan validados con Zod.

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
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
import type { Member, MemberStatus } from "@/lib/types"

const memberSchema = z.object({
  nombre: z.string().min(2, "Minimo 2 caracteres"),
  apellido: z.string().min(2, "Minimo 2 caracteres"),
  email: z.string().email("Email invalido"),
  telefono: z.string().min(8, "Telefono invalido"),
  estado: z.enum(["activo", "inactivo", "pendiente", "congelado"]),
  planId: z.string().min(1, "Selecciona un plan"),
  fechaVencimiento: z.string().min(1, "Fecha requerida"),
  notas: z.string().optional(),
})

type MemberFormData = z.infer<typeof memberSchema>

interface MemberFormProps {
  member?: Member
  onSuccess: () => void
  onCancel: () => void
}

export function MemberForm({ member, onSuccess, onCancel }: MemberFormProps) {
  const plans = useGymStore((s) => s.plans)
  const addMember = useGymStore((s) => s.addMember)
  const updateMember = useGymStore((s) => s.updateMember)

  const form = useForm<MemberFormData>({
    resolver: zodResolver(memberSchema),
    defaultValues: member
      ? {
          nombre: member.nombre,
          apellido: member.apellido,
          email: member.email,
          telefono: member.telefono,
          estado: member.estado,
          planId: member.planId,
          fechaVencimiento: member.fechaVencimiento,
          notas: member.notas ?? "",
        }
      : {
          nombre: "",
          apellido: "",
          email: "",
          telefono: "",
          estado: "activo" as MemberStatus,
          planId: "",
          fechaVencimiento: "",
          notas: "",
        },
  })

  function onSubmit(data: MemberFormData) {
    // BACKEND TODO: Aqui harias tu fetch POST o PUT
    if (member) {
      updateMember(member.id, data)
    } else {
      const newMember: Member = {
        ...data,
        id: `m-${Date.now()}`,
        fechaRegistro: new Date().toISOString().split("T")[0],
      }
      addMember(newMember)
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
                  <Input placeholder="Juan" {...field} />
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
                  <Input placeholder="Perez" {...field} />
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
                  <Input type="email" placeholder="juan@email.com" {...field} />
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
                  <Input placeholder="+52 55 1234 5678" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="planId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Plan</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar plan" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {plans.map((plan) => (
                      <SelectItem key={plan.id} value={plan.id}>
                        {plan.nombre} - ${plan.precio}/mes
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
            name="estado"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Estado</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Estado" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="activo">Activo</SelectItem>
                    <SelectItem value="inactivo">Inactivo</SelectItem>
                    <SelectItem value="pendiente">Pendiente</SelectItem>
                    <SelectItem value="congelado">Congelado</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <FormField
          control={form.control}
          name="fechaVencimiento"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Fecha Vencimiento</FormLabel>
              <FormControl>
                <Input type="date" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="notas"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Notas</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Notas adicionales sobre el miembro..."
                  rows={3}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex items-center justify-end gap-3 pt-2">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancelar
          </Button>
          <Button type="submit">
            {member ? "Guardar Cambios" : "Registrar Miembro"}
          </Button>
        </div>
      </form>
    </Form>
  )
}
