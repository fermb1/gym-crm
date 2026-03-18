"use client"

import { useGymStore } from "@/lib/store"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { RoleGuard } from "@/components/role-guard"
import { Check } from "lucide-react"
import { formatCurrency } from "@/lib/utils"
import { useState, useEffect } from "react"

export default function PlanesPage() {
  const [plans, setPlans] = useState()
  const currentUser = useGymStore((s) => s.currentUser)
  const [loadingPlanId, setLoadingPlanId] = useState<string | null>(null)

  const handleCheckout = async (plan: any) => {
   

    try {
      setLoadingPlanId(plan.id)

      const response = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: plan.precio,
          userId: "user_123",
          successUrl: "http://localhost:3000/dashboard/planes",
          cancelUrl: "http://localhost:3000/dashboard/planes",
        }),
      })

      if (!response.ok) throw new Error("No se pudo iniciar la compra")

      const data = await response.json()
      if (data.url) {
        window.location.href = data.url
      }
    } catch (error) {
      console.error("Error al redirigir a checkout:", error)
    } finally {
      setLoadingPlanId(null)
    }
  }

  useEffect(() => {
    // Fetch plans from API
    fetch('/api/plans')
      .then(res => res.json())
      .then(data => setPlans(data))
  }, [])
  return (
    <RoleGuard allowedRoles={["admin"]}>
      <div className="space-y-6 p-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Planes</h1>
          <p className="text-sm text-muted-foreground">
            Planes disponibles desde Stripe
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {plans?.map((plan: any) => (
            <Card
              key={plan.id}
              className={
                plan.activo
                  ? "relative border-primary/30"
                  : "relative opacity-60"
              }
            >
              <CardHeader className="pb-3">
                <div>
                  <CardTitle className="text-lg text-foreground">
                    {plan.nombre}
                  </CardTitle>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {plan.descripcion}
                  </p>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-foreground">
                    {formatCurrency(plan.precio)}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    /{plan.duracionMeses === 1 ? 'mes' : plan.duracionMeses === 12 ? 'año' : 'periodo'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge
                    variant="outline"
                    className={
                      plan.activo
                        ? "bg-primary/10 text-primary border-primary/20"
                        : "bg-muted text-muted-foreground"
                    }
                  >
                    {plan.activo ? "Activo" : "Inactivo"}
                  </Badge>
                  <button
                    onClick={() => handleCheckout(plan)}
                    disabled={loadingPlanId === plan.id}
                    className="ml-auto text-sm text-primary hover:underline disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loadingPlanId === plan.id ? "redirigiendo..." : "comprar"}
                  </button>
                </div>
                <ul className="space-y-2">
                  {plan.beneficios.map((beneficio: string) => (
                    <li
                      key={beneficio}
                      className="flex items-start gap-2 text-sm text-foreground"
                    >
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                      {beneficio}
                    </li>
                  ))}
                </ul> 
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </RoleGuard>
  )
}
