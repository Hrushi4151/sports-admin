import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import TopNav from "@/components/top-nav"
import CoachDashboard from "@/components/coach-dashboard"

export const dynamic = "force-dynamic"

export default async function CoachPage() {
  const cookieStore = await cookies()
  const session = cookieStore.get("admin_session")?.value
  const userRole = cookieStore.get("user_role")?.value
  
  if (session !== "true" || userRole !== "coach") redirect("/login")

  return (
    <main className="min-h-dvh">
      <TopNav />
      <section className="p-4 md:p-6 lg:p-8">
        <CoachDashboard />
      </section>
    </main>
  )
}