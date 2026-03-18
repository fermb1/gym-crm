import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    const payments = await prisma.payment.findMany({
      include: { user: true },
    })

    // Mapear a formato de Payment esperado por front
    const mappedPayments = payments.map(payment => ({
      id: payment.id,
      miembroId: payment.userId,
      miembroNombre: payment.user.name,
      monto: payment.amount,
      fecha: `${payment.year}-${String(payment.month).padStart(2, '0')}-01`, // Fecha aproximada YYYY-MM-01
      estado: payment.status === "PAID" ? "pagado" : payment.status === "PENDING" ? "pendiente" : "cancelado",
      metodo: payment.method,
      planNombre: "", // No hay
      concepto: "Pago mensual",
    }))

    return Response.json(mappedPayments)
  } catch (error) {
    console.log(error)
    return Response.json({ error: "Error al obtener los pagos" }, { status: 500 })
  }
}
