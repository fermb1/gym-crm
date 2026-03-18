import { prisma } from "@/lib/prisma"
import { Role } from "@/lib/types"



export async function GET(){
    try {
        const users = await prisma.user.findMany()
        return Response.json(users)
    } catch (error) {
        console.log(error)
        return Response.json({ error: "Error al obtener los usuarios" }, { status: 500 })
    }
}


export async function POST(request: Request){
    try {
        const body = await request.json()
        const user = await prisma.user.create({
            data: {
               user: body.userId,
               role: body.role,
               state: body.state,
               planId: body.planId,
            }
        })
        if (!user.name || !user.email || !user.phone || !user.address || !user.role || !user.state) {
            return Response.json({ error: "Error al crear el usuario" }, { status: 500 })
        }
        return Response.json(user)
    } catch (error) {
        console.log(error)
        return Response.json({ error: "Error al crear el usuario" }, { status: 500 })
    }
}



export async function DELETE(request: Request){
    try {
        const body = await request.json()
        
        const user = await prisma.user.delete({
            where: {
                id: body.id
            }
        })
        if (!user) {
            return Response.json({ error: "Error al eliminar el usuario" }, { status: 500 })
        }
        return Response.json(user)
    } catch (error) {
        console.log(error)
        return Response.json({ error: "Error al eliminar el usuario" }, { status: 500 })
    }
}