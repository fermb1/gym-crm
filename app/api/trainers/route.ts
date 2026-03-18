import { prisma } from "@/lib/prisma"


export async function GET() {
  try {
    const trainerProfiles = await prisma.trainerProfile.findMany({
      include: { user: true },
    })

    // Mapear a formato de Trainer esperado por front
    const trainers = trainerProfiles.map((profile: any) => ({
      id: profile.id,
      nombre: profile.user.name,
      apellido: "", // No hay
      email: profile.user.email,
      especialidad: profile.specialty,
      clasesAsignadas: profile.classes,
      fechaContratacion: profile.createdAt.toISOString().split('T')[0],
      estado: profile.state ? "activo" : "inactivo",
    }))

    return Response.json(trainers)
  } catch (error) {
    console.log(error)
    return Response.json({ error: "Error al obtener los entrenadores" }, { status: 500 })
  }
}

export async function POST(request: Request ){
    try {
        const body = await request.json()
        const trainers = await prisma.trainerProfile.create({
            data: {
                userId: body.userId,
                specialty: body.specialty,
                classes: body.classes,
                state: body.state,
            }
        })
        return Response.json(trainers)
    } catch (error) {
        console.log(error)
        return Response.json({ error: "Error al crear el entrenador" }, { status: 500 })
    }
}

export async function DELETE(request: Request){
    try {
        const body = await request.json()
        if (!body.id) {
            return Response.json({ error: "Error al eliminar el entrenador" }, { status: 500 })
        }
        const trainers = await prisma.trainerProfile.delete({
            where: {
                id: body.id
            }
        })
        return Response.json(trainers)
    } catch (error) {
        console.log(error)
        return Response.json({ error: "Error al eliminar el entrenador" }, { status: 500 })
    }
}