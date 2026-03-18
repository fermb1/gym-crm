import {stripe } from "@/lib/stripe"
import {prisma} from "@/lib/prisma"



export async function POST(req: Request){
    const body = await req.text()
    const signature = req.headers.get("stripe-signature")
    if (!signature) {
        return new Response("missing stripe-signature", { status: 400 })
    }

    let event

    try {
        event = stripe.webhooks.constructEvent(
            body,
            signature,
            process.env.STRIPE_WEBHOOK_SECRET!
        )

    } catch (error) {
        return new Response("webhook error", {status: 400})
    }
   
    if(event.type === "checkout.session.completed"){
        const session = event.data.object as any

        const userId = session.metadata.userId

        await prisma.payment.create({
            data: {
             userId,
             amount: session.amount_total / 100,
             month: new Date().getMonth() + 1,
             year: new Date().getFullYear(),
             method: "card", 
             status: "paid" 
            }
        })
        await prisma.user.update({
            where: { id: userId },
            data: { state: true },

        })
    }
    return new Response("webhook processed", {status: 200})
}