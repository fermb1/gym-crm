"use client"

import { useEffect } from "react"
import { AppSidebar } from "@/components/app-sidebar"
import { useGymStore } from "@/lib/store"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const sidebarOpen = useGymStore((s) => s.sidebarOpen)
  const setSidebarOpen = useGymStore((s) => s.setSidebarOpen)

  // Setters para cargar datos reales desde APIs
  const setMembers = useGymStore((s) => s.setMembers)
  const setTrainers = useGymStore((s) => s.setTrainers)
  const setClasses = useGymStore((s) => s.setClasses)
  const setPayments = useGymStore((s) => s.setPayments)
  const setPlans = useGymStore((s) => s.setPlans)
  const setCurrentUser = useGymStore((s) => s.setCurrentUser)

  useEffect(() => {
    let cancelled = false

    async function loadData() {
      try {
        // Cargar datos paralelos desde las APIs
        const [
          membersRes,
          trainersRes,
          classesRes,
          paymentsRes,
          plansRes,
          authRes,
        ] = await Promise.all([
          fetch("/api/members"),
          fetch("/api/trainers"),
          fetch("/api/classes"),
          fetch("/api/payment"),
          fetch("/api/plans"),
          fetch("/api/auth/me"), // Para usuario actual
        ])

        // Verificar respuestas
        if (!membersRes.ok) throw new Error("Error al cargar miembros")
        if (!trainersRes.ok) throw new Error("Error al cargar entrenadores")
        if (!classesRes.ok) throw new Error("Error al cargar clases")
        if (!paymentsRes.ok) throw new Error("Error al cargar pagos")
        if (!plansRes.ok) throw new Error("Error al cargar planes")
        if (!authRes.ok) throw new Error("Error al cargar usuario actual")

        // Parsear JSON
        const [
          members,
          trainers,
          classes,
          payments,
          plans,
          currentUser,
        ] = await Promise.all([
          membersRes.json(),
          trainersRes.json(),
          classesRes.json(),
          paymentsRes.json(),
          plansRes.json(),
          authRes.json(),
        ])

        // Debug logs
        console.log("Datos cargados desde APIs:", { members, trainers, classes, payments, plans, currentUser })

        // Evitar setear estado si el componente se desmontó
        if (cancelled) return

        // Actualizar store con datos reales
        setMembers(members)
        setTrainers(trainers)
        setClasses(classes)
        setPayments(payments)
        setPlans(plans)
        setCurrentUser(currentUser)
      } catch (error) {
        console.error("Error cargando datos desde APIs:", error)
        // En caso de error, mantener mocks o mostrar mensaje
      }
    }

    loadData()

    return () => {
      cancelled = true
    }
  }, [
    setMembers,
    setTrainers,
    setClasses,
    setPayments,
    setPlans,
    setCurrentUser,
  ])

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Sidebar - hidden on mobile by default */}
      <div className="hidden md:flex">
        <AppSidebar />
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="relative z-50 h-full w-64">
            <AppSidebar />
          </div>
        </div>
      )}

      {/* Main content */}
      <main className="flex flex-1 flex-col overflow-hidden">
        {/* Mobile header */}
        <header className="flex h-14 items-center gap-4 border-b border-border bg-card px-4 md:hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(true)}
            aria-label="Abrir menu"
          >
            <Menu className="size-5" />
          </Button>
          <span className="text-lg font-bold text-foreground">GymFit</span>
        </header>

        <div className="flex-1 overflow-y-auto">
          {children}
        </div>
      </main>
    </div>
  )
}
