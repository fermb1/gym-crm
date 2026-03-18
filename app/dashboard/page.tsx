"use client"

import { MetricsGrid } from "@/components/dashboard/metrics-grid"
import {
  RevenueChart,
  MembershipPieChart,
  AttendanceChart,
} from "@/components/dashboard/charts"
import { RecentActivity, UpcomingClasses } from "@/components/dashboard/activity"
import { useGymStore } from "@/lib/store"

export default function DashboardPage() {
  const currentUser = useGymStore((s) => s.currentUser)

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground text-balance">
          {"Bienvenido, "}
          {currentUser.nombre}
        </h1>
        <p className="text-sm text-muted-foreground">
          Resumen de tu gimnasio hoy
        </p>
      </div>

      {/* Metricas */}
      <MetricsGrid />

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <RevenueChart />
        <MembershipPieChart />
      </div>

      <AttendanceChart />

      {/* Activity + Classes */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <RecentActivity />
        <UpcomingClasses />
      </div>
    </div>
  )
}
