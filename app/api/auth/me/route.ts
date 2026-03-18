import { prisma } from "@/lib/prisma"

// Para este ejemplo, asumimos que el usuario actual tiene ID fijo o se obtiene de sesión.
// En producción, usarías auth como NextAuth para obtener el userId del token/session.
export async function GET() {
  try {
    // Asumir usuario con ID fijo para demo. Reemplaza con lógica de auth real.
    const user = await prisma.user.findUnique({
      where: { id: "usr-001" }, // Cambia esto por el ID del usuario autenticado
    })

    if (!user) {
      return Response.json({ error: "Usuario no encontrado" }, { status: 404 })
    }

    // Mapear rol de Prisma a front
    const roleMap = {
      MEMBER: "recepcionista",
      TRAINER: "entrenador",
      // Agregar más si hay
    } as const

    const mappedUser = {
      id: user.id,
      nombre: user.name,
      email: user.email,
      rol: roleMap[user.role] || "admin", // Default a admin si no mapea
    }

    return Response.json(mappedUser)
  } catch (error) {
    console.log(error)
    return Response.json({ error: "Error al obtener el usuario actual" }, { status: 500 })
  }
}
