import { redirect } from "next/navigation"

// Redirige a /dashboard automaticamente
// BACKEND TODO: Aqui deberia verificar si hay sesion activa.
// Si no hay sesion, redirigir a /login
export default function Home() {
  redirect("/dashboard")
}
