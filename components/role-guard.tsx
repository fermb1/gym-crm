"use client"

// ============================================
// COMPONENTE DE PROTECCION DE RUTAS
// ============================================
// BACKEND TODO: Reemplaza la logica de autenticacion.
// Actualmente lee el rol del store de Zustand (mock).
// En produccion, deberias:
//   1. Verificar la sesion del usuario (cookie/token JWT)
//   2. Hacer un GET /api/auth/me para obtener el usuario
//   3. Redirigir a /login si no hay sesion
//   4. Mostrar "No autorizado" si el rol no tiene permiso
//
// Navega a: lib/store.ts > currentUser.rol para ver como se determina el rol

import { useGymStore } from "@/lib/store"
import type { Role } from "@/lib/types"

interface RoleGuardProps {
  allowedRoles: Role[]
  children: React.ReactNode
  fallback?: React.ReactNode
}

export function RoleGuard({ allowedRoles, children, fallback }: RoleGuardProps) {
  const currentUser = useGymStore((s) => s.currentUser)

  if (!allowedRoles.includes(currentUser.rol)) {
    return (
      fallback ?? (
        <div className="flex flex-1 items-center justify-center p-8">
          <div className="text-center">
            <h2 className="text-2xl font-semibold text-foreground">
              Acceso Restringido
            </h2>
            <p className="mt-2 text-muted-foreground">
              No tienes permisos para acceder a esta seccion.
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {"Tu rol actual es: "}
              <span className="font-medium text-foreground">
                {currentUser.rol}
              </span>
            </p>
          </div>
        </div>
      )
    )
  }

  return <>{children}</>
}
