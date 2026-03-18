import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    const users = await prisma.user.findMany({
      where: { role: "MEMBER" },
    })

    // Mapear a formato de Member esperado por front
    const members = users.map(user => ({
      id: user.id,
      nombre: user.name,
      apellido: "", // No hay apellido en schema, dejar vacío
      email: user.email,
      telefono: user.phone,
      fechaRegistro: user.createdAt.toISOString().split('T')[0], // Fecha en formato YYYY-MM-DD
      estado: user.state ? "activo" : "inactivo",
      planId: user.planId,
      fechaVencimiento: "", // No hay en schema
      notas: "", // No hay
    }))

    return Response.json(members)
  } catch (error) {
    console.log(error)
    return Response.json({ error: "Error al obtener los miembros" }, { status: 500 })
  }
}
