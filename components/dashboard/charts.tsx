"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useGymStore } from "@/lib/store"
import { formatCurrency } from "@/lib/utils"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from "recharts"

const CHART_COLORS = [
  "var(--color-chart-1)",
  "var(--color-chart-2)",
  "var(--color-chart-3)",
  "var(--color-chart-5)",
]

export function RevenueChart() {
  const payments = useGymStore((s) => s.payments)

  // Calcular ingresos mensuales desde payments
  const monthlyRevenue = [
    { mes: "Ene", ingresos: 0, gastos: 0 },
    { mes: "Feb", ingresos: 0, gastos: 0 },
    { mes: "Mar", ingresos: 0, gastos: 0 },
    { mes: "Abr", ingresos: 0, gastos: 0 },
    { mes: "May", ingresos: 0, gastos: 0 },
    { mes: "Jun", ingresos: 0, gastos: 0 },
    { mes: "Jul", ingresos: 0, gastos: 0 },
    { mes: "Ago", ingresos: 0, gastos: 0 },
    { mes: "Sep", ingresos: 0, gastos: 0 },
    { mes: "Oct", ingresos: 0, gastos: 0 },
    { mes: "Nov", ingresos: 0, gastos: 0 },
    { mes: "Dic", ingresos: 0, gastos: 0 },
  ]

  // Agregar ingresos desde payments
  payments.forEach(payment => {
    const date = new Date(payment.fecha)
    const monthIndex = date.getMonth()
    if (monthIndex >= 0 && monthIndex < 12) {
      monthlyRevenue[monthIndex].ingresos += payment.monto
    }
  })

  return (
    <Card className="col-span-full lg:col-span-2">
      <CardHeader>
        <CardTitle className="text-base font-semibold text-foreground">
          Ingresos vs Gastos Mensuales
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyRevenue}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="var(--color-border)"
              />
              <XAxis
                dataKey="mes"
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <YAxis
                stroke="var(--color-muted-foreground)"
                fontSize={12}
                tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--color-card)",
                  borderColor: "var(--color-border)",
                  borderRadius: "8px",
                  color: "var(--color-foreground)",
                }}
                formatter={(value: number) => [
                  formatCurrency(value),
                  "",
                ]}
              />
              <Legend />
              <Bar
                dataKey="ingresos"
                fill="var(--color-chart-1)"
                radius={[4, 4, 0, 0]}
                name="Ingresos"
              />
              <Bar
                dataKey="gastos"
                fill="var(--color-chart-2)"
                radius={[4, 4, 0, 0]}
                name="Gastos"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}

export function MembershipPieChart() {
  const members = useGymStore((s) => s.members)
  const plans = useGymStore((s) => s.plans)

  // Calcular distribución de membresías
  const planCounts: Record<string, number> = {}
  members.forEach(member => {
    planCounts[member.planId] = (planCounts[member.planId] || 0) + 1
  })

  const membershipDistribution = plans.map(plan => ({
    plan: plan.nombre,
    cantidad: planCounts[plan.id] || 0,
    fill: CHART_COLORS[plans.indexOf(plan) % CHART_COLORS.length],
  }))

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base font-semibold text-foreground">
          Distribucion de Membresias
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={membershipDistribution}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={4}
                dataKey="cantidad"
                nameKey="plan"
              >
                {membershipDistribution.map((entry, index) => (
                  <Cell
                    key={entry.plan}
                    fill={CHART_COLORS[index % CHART_COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--color-card)",
                  borderColor: "var(--color-border)",
                  borderRadius: "8px",
                  color: "var(--color-foreground)",
                }}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}

export function AttendanceChart() {
  // No hay datos de asistencia en el store, usar vacío
  const attendanceData = []

  return (
    <Card className="col-span-full">
      <CardHeader>
        <CardTitle className="text-base font-semibold text-foreground">
          Asistencia Semanal
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[250px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={attendanceData}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="var(--color-border)"
              />
              <XAxis
                dataKey="dia"
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <YAxis
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--color-card)",
                  borderColor: "var(--color-border)",
                  borderRadius: "8px",
                  color: "var(--color-foreground)",
                }}
              />
              <Area
                type="monotone"
                dataKey="asistencia"
                stroke="var(--color-chart-1)"
                fill="var(--color-chart-1)"
                fillOpacity={0.15}
                strokeWidth={2}
                name="Asistencia"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
