// ============================================
// ZUSTAND STORE - Estado Global
// ============================================
// BACKEND TODO: Este store usa datos mock. Para conectar tu backend:
//
// 1. Importa tu servicio de API en vez de mock-data
// 2. Convierte las funciones set* en funciones async que:
//    a) Llamen a tu API (POST/PUT/DELETE)
//    b) Si la API responde OK, actualicen el estado local con set()
//    c) Si falla, muestren un toast/error
//
// Ejemplo de como modificar addMember:
//
//   addMember: async (member) => {
//     const response = await fetch('/api/members', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify(member),
//     })
//     if (!response.ok) throw new Error('Error al crear miembro')
//     const newMember = await response.json()
//     set((state) => ({ members: [...state.members, newMember] }))
//   },
//
// Para cargar datos iniciales, crea un useEffect en tu layout:
//
//   useEffect(() => {
//     fetch('/api/members').then(r => r.json()).then(data => {
//       useGymStore.getState().setMembers(data)
//     })
//   }, [])

import { create } from "zustand"
import type { Member, GymClass, Payment, Plan, Trainer, User, Role } from "./types"

// Removidos imports de mock-data para usar datos reales desde APIs

interface GymStore {
  // Auth / Usuario actual
  currentUser: User
  setCurrentUser: (user: User) => void
  switchRole: (role: Role) => void // Para demo - quitar en produccion

  // Miembros
  members: Member[]
  setMembers: (members: Member[]) => void
  addMember: (member: Member) => void
  updateMember: (id: string, data: Partial<Member>) => void
  deleteMember: (id: string) => void

  // Clases
  classes: GymClass[]
  setClasses: (classes: GymClass[]) => void
  addClass: (gymClass: GymClass) => void
  updateClass: (id: string, data: Partial<GymClass>) => void
  deleteClass: (id: string) => void

  // Pagos
  payments: Payment[]
  setPayments: (payments: Payment[]) => void
  addPayment: (payment: Payment) => void
  updatePayment: (id: string, data: Partial<Payment>) => void

  // Planes
  plans: Plan[]
  setPlans: (plans: Plan[]) => void
  addPlan: (plan: Plan) => void
  updatePlan: (id: string, data: Partial<Plan>) => void

  // Entrenadores
  trainers: Trainer[]
  setTrainers: (trainers: Trainer[]) => void
  addTrainer: (trainer: Trainer) => void
  updateTrainer: (id: string, data: Partial<Trainer>) => void
  deleteTrainer: (id: string) => void

  // UI
  sidebarOpen: boolean
  setSidebarOpen: (open: boolean) => void
}

export const useGymStore = create<GymStore>((set) => ({
  // Auth
  currentUser: {
    id: "",
    nombre: "",
    email: "",
    rol: "admin" as Role,
  },
  setCurrentUser: (user) => set({ currentUser: user }),
  switchRole: (role) =>
    set((state) => ({
      currentUser: { ...state.currentUser, rol: role },
    })),

  // Miembros
  members: [],
  setMembers: (members) => set({ members }),
  addMember: (member) =>
    set((state) => ({ members: [...state.members, member] })),
  updateMember: (id, data) =>
    set((state) => ({
      members: state.members.map((m) => (m.id === id ? { ...m, ...data } : m)),
    })),
  deleteMember: (id) =>
    set((state) => ({
      members: state.members.filter((m) => m.id !== id),
    })),

  // Clases
  classes: [],
  setClasses: (classes) => set({ classes }),
  addClass: (gymClass) =>
    set((state) => ({ classes: [...state.classes, gymClass] })),
  updateClass: (id, data) =>
    set((state) => ({
      classes: state.classes.map((c) => (c.id === id ? { ...c, ...data } : c)),
    })),
  deleteClass: (id) =>
    set((state) => ({
      classes: state.classes.filter((c) => c.id !== id),
    })),

  // Pagos
  payments: [],
  setPayments: (payments) => set({ payments }),
  addPayment: (payment) =>
    set((state) => ({ payments: [...state.payments, payment] })),
  updatePayment: (id, data) =>
    set((state) => ({
      payments: state.payments.map((p) =>
        p.id === id ? { ...p, ...data } : p
      ),
    })),

  // Planes
  plans: [],
  setPlans: (plans) => set({ plans }),
  addPlan: (plan) => set((state) => ({ plans: [...state.plans, plan] })),
  updatePlan: (id, data) =>
    set((state) => ({
      plans: state.plans.map((p) => (p.id === id ? { ...p, ...data } : p)),
    })),

  // Entrenadores
  trainers: [],
  setTrainers: (trainers) => set({ trainers }),
  addTrainer: (trainer) =>
    set((state) => ({ trainers: [...state.trainers, trainer] })),
  updateTrainer: (id, data) =>
    set((state) => ({
      trainers: state.trainers.map((t) =>
        t.id === id ? { ...t, ...data } : t
      ),
    })),
  deleteTrainer: (id) =>
    set((state) => ({
      trainers: state.trainers.filter((t) => t.id !== id),
    })),

  // UI
  sidebarOpen: true,
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
}))
