import type { Role } from "./types"
import {
  LayoutDashboard,
  Users,
  Dumbbell,
  CalendarDays,
  CreditCard,
  ClipboardList,
  UserCog,
  type LucideIcon,
} from "lucide-react"

export interface NavItem {
  label: string
  href: string
  icon: LucideIcon
  roles: Role[]
}

// ============================================
// NAVEGACION POR ROL
// ============================================
// admin: ve todo
// entrenador: dashboard, clases, miembros (solo lectura)
// recepcionista: dashboard, miembros, pagos

export const navItems: NavItem[] = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
    roles: ["admin", "entrenador", "recepcionista"],
  },
  {
    label: "Miembros",
    href: "/dashboard/miembros",
    icon: Users,
    roles: ["admin", "recepcionista"],
  },
  {
    label: "Clases",
    href: "/dashboard/clases",
    icon: CalendarDays,
    roles: ["admin", "entrenador"],
  },
  {
    label: "Pagos",
    href: "/dashboard/pagos",
    icon: CreditCard,
    roles: ["admin", "recepcionista"],
  },
  {
    label: "Planes",
    href: "/dashboard/planes",
    icon: ClipboardList,
    roles: ["admin"],
  },
  {
    label: "Entrenadores",
    href: "/dashboard/entrenadores",
    icon: Dumbbell,
    roles: ["admin"],
  },
  {
    label: "Staff",
    href: "/dashboard/staff",
    icon: UserCog,
    roles: ["admin"],
  },
]

export function getNavForRole(role: Role): NavItem[] {
  return navItems.filter((item) => item.roles.includes(role))
}
