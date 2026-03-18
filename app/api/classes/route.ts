export async function GET() {
  try {
    // No hay modelo GymClass en Prisma, devolver vacío
    return Response.json([])
  } catch (error) {
    console.log(error)
    return Response.json({ error: "Error al obtener las clases" }, { status: 500 })
  }
}
