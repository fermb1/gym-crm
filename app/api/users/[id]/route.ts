import { prisma } from "@/lib/prisma"


export default async function handler(request: Request, { params }: { params: { id: string } }) {
    try {
    const id = params.id
    const user = await prisma.user.findUnique({
        where: {
            id: id
        }
    })
    if (!user) {
        return Response.json({ error: "Usuario no encontrado" }, { status: 404 })
    }
    return Response.json(user)       
    } catch (error) {
        console.log(error)
        return Response.json({ error: "Error al obtener el usuario" }, { status: 500 })
    }
}