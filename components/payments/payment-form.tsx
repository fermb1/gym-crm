"use client"

// BACKEND TODO: POST /api/payments (crear) o PUT /api/payments/:id (editar)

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
import type { Payment, PaymentStatus, PaymentMethod } from "@/lib/types"

const paymentSchema = z.object({
  miembroId: z.string().min(1, "Selecciona un miembro"),
  monto: z.coerce.number().min(1, "El monto debe ser mayor a 0"),
  estado: z.enum(["pagado", "pendiente", "vencido", "cancelado"]),
  metodo: z.enum(["efectivo", "tarjeta", "transferencia"]),
  concepto: z.string().min(2, "Concepto requerido"),
})

type PaymentFormData = z.infer<typeof paymentSchema>

interface PaymentFormProps {
  payment?: Payment
  onSuccess: () => void
  onCancel: () => void
}

export function PaymentForm({ payment, onSuccess, onCancel }: PaymentFormProps) {
  const members = useGymStore((s) => s.members)
  const plans = useGymStore((s) => s.plans)
  const addPayment = useGymStore((s) => s.addPayment)
  const updatePayment = useGymStore((s) => s.updatePayment)

  const form = useForm<PaymentFormData>({
    resolver: zodResolver(paymentSchema),
    defaultValues: payment
      ? {
          miembroId: payment.miembroId,
          monto: payment.monto,
          estado: payment.estado,
          metodo: payment.metodo,
          concepto: payment.concepto,
        }
      : {
          miembroId: "",
          monto: 0,
          estado: "pendiente" as PaymentStatus,
          metodo: "efectivo" as PaymentMethod,
          concepto: "",
        },
  })

  function onSubmit(data: PaymentFormData) {
    const member = members.find((m) => m.id === data.miembroId)
    const plan = member ? plans.find((p) => p.id === member.planId) : null

    if (payment) {
      updatePayment(payment.id, {
        ...data,
        miembroNombre: member
          ? `${member.nombre} ${member.apellido}`
          : payment.miembroNombre,
        planNombre: plan?.nombre ?? payment.planNombre,
      })
    } else {
      const newPayment: Payment = {
        ...data,
        id: `pay-${Date.now()}`,
        fecha: new Date().toISOString().split("T")[0],
        miembroNombre: member
          ? `${member.nombre} ${member.apellido}`
          : "Desconocido",
        planNombre: plan?.nombre ?? "Sin plan",
      }
      addPayment(newPayment)
    }
    onSuccess()
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="miembroId"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Miembro</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar miembro" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {members.map((m) => (
                    <SelectItem key={m.id} value={m.id}>
                      {m.nombre} {m.apellido}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="monto"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Monto ($)</FormLabel>
                <FormControl>
                  <Input type="number" min={0} step={1} {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="metodo"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Metodo de Pago</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="efectivo">Efectivo</SelectItem>
                    <SelectItem value="tarjeta">Tarjeta</SelectItem>
                    <SelectItem value="transferencia">Transferencia</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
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
                  <SelectItem value="pagado">Pagado</SelectItem>
                  <SelectItem value="pendiente">Pendiente</SelectItem>
                  <SelectItem value="vencido">Vencido</SelectItem>
                  <SelectItem value="cancelado">Cancelado</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="concepto"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Concepto</FormLabel>
              <FormControl>
                <Input placeholder="Mensualidad Febrero" {...field} />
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
            {payment ? "Guardar Cambios" : "Registrar Pago"}
          </Button>
        </div>
      </form>
    </Form>
  )
}
