import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-06-20',
})

export async function GET() {
  try {
    // Obtener precios con productos expandidos
    const prices = await stripe.prices.list({
      expand: ['data.product'],
      active: true,
      type: 'recurring', // Asumir planes recurrentes mensuales
    })

    // Mapear a formato Plan esperado por front
    const plans = prices.data.map(price => {
      const product = price.product as Stripe.Product
      const interval = price.recurring?.interval
      let duracionMeses = 1 // Default mensual
      if (interval === 'month') duracionMeses = 1
      else if (interval === 'year') duracionMeses = 12
      // Otros intervals si necesario

      return {
        id: price.id,
        nombre: product.name,
        precio: price.unit_amount! / 100, // Convertir de centavos
        duracionMeses,
        descripcion: product.description || '',
        activo: product.active,
        beneficios: product.metadata.benefits ? product.metadata.benefits.split('\n') : [],
      }
    })

    return Response.json(plans)
  } catch (error) {
    console.error('Error fetching plans from Stripe:', error)
    return Response.json({ error: "Error al obtener los planes desde Stripe" }, { status: 500 })
  }
}