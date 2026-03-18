import { stripe } from "@/lib/stripe";
import { prisma } from "@/lib/prisma";


export async function POST(req: Request){
    try {
        const body = await req.json()

        const session = await stripe.checkout.sessions.create({
            payment_method_types: ["card"],
            mode: "payment",
            line_items: [
                {
                    price_data: {
                        currency: "usd",
                        product_data: {
                            name: "Plan de membresia",
                        },
                        unit_amount: body.amount * 100,   
                    },
                    quantity: 1,
                },
            ],
            metadata:{
                userId: body.userId,
            },
            success_url: `${process.env.NEXT_PUBLIC_APP_URL}/payment-success`,
            cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/`,
            
        })
        return Response.json({ url: session.url })
    } catch (error) {
        console.log(error)
        return Response.json({ error: "Error al crear la sesión de pago" }, { status: 500 })
    }
}