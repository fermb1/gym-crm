"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { useGymStore } from "@/lib/store"
import { getNavForRole } from "@/lib/navigation"
import { Dumbbell, ChevronLeft, LogOut } from "lucide-react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import type { Role } from "@/lib/types"

const roleLabels: Record<Role, string> = {
  admin: "Administrador",
  entrenador: "Entrenador",
  recepcionista: "Recepcionista",
}

const roleBadgeClasses: Record<Role, string> = {
  admin: "bg-primary text-primary-foreground",
  entrenador: "bg-chart-2 text-foreground",
  recepcionista: "bg-chart-3 text-foreground",
}

export function AppSidebar() {
  const pathname = usePathname()
  const currentUser = useGymStore((s) => s.currentUser)
  const switchRole = useGymStore((s) => s.switchRole)
  const sidebarOpen = useGymStore((s) => s.sidebarOpen)
  const setSidebarOpen = useGymStore((s) => s.setSidebarOpen)
  const navItems = getNavForRole(currentUser.rol)

  return (
    <aside
      className={cn(
        "flex h-screen flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-all duration-300",
        sidebarOpen ? "w-64" : "w-16"
      )}
    >
      {/* Logo */}
      <div className="flex h-16 items-center gap-3 px-4">
        <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
          <Dumbbell className="size-4" />
        </div>
        {sidebarOpen && (
          <span className="text-lg font-bold tracking-tight">GymFit</span>
        )}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="ml-auto flex size-6 items-center justify-center rounded-md text-sidebar-foreground/60 hover:bg-sidebar-accent hover:text-sidebar-foreground"
          aria-label={sidebarOpen ? "Cerrar menu" : "Abrir menu"}
        >
          <ChevronLeft
            className={cn(
              "size-4 transition-transform",
              !sidebarOpen && "rotate-180"
            )}
          />
        </button>
      </div>

      <Separator className="bg-sidebar-border" />

      {/* Navegacion */}
      <nav className="flex-1 space-y-1 px-2 py-4" aria-label="Menu principal">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/dashboard" && pathname.startsWith(item.href))
          const Icon = item.icon
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
              )}
              title={!sidebarOpen ? item.label : undefined}
            >
              <Icon className="size-5 shrink-0" />
              {sidebarOpen && <span>{item.label}</span>}
            </Link>
          )
        })}
      </nav>

      <Separator className="bg-sidebar-border" />

      {/* Selector de rol (solo para demo) */}
      <div className="p-3">
        {sidebarOpen && (
          <div className="space-y-3">
            <p className="text-[10px] uppercase tracking-widest text-sidebar-foreground/50">
              Cambiar Rol (Demo)
            </p>
            <Select
              value={currentUser.rol}
              onValueChange={(v) => switchRole(v as Role)}
            >
              <SelectTrigger className="h-9 border-sidebar-border bg-sidebar-accent text-sidebar-foreground text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="admin">Administrador</SelectItem>
                <SelectItem value="entrenador">Entrenador</SelectItem>
                <SelectItem value="recepcionista">Recepcionista</SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}
      </div>

      <Separator className="bg-sidebar-border" />

      {/* User info */}
      <div className="flex items-center gap-3 p-3">
        <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-sidebar-accent text-sm font-semibold text-sidebar-foreground">
          {currentUser.nombre.charAt(0)}
        </div>
        {sidebarOpen && (
          <div className="flex-1 overflow-hidden">
            <p className="truncate text-sm font-medium text-sidebar-foreground">
              {currentUser.nombre}
            </p>
            <Badge
              className={cn(
                "mt-0.5 text-[10px]",
                roleBadgeClasses[currentUser.rol]
              )}
            >
              {roleLabels[currentUser.rol]}
            </Badge>
          </div>
        )}
        {sidebarOpen && (
          <button
            className="ml-auto text-sidebar-foreground/50 hover:text-sidebar-foreground"
            aria-label="Cerrar sesion"
            title="BACKEND TODO: Implementar logout en /api/auth/logout"
          >
            <LogOut className="size-4" />
          </button>
        )}
      </div>
    </aside>
  )
}
