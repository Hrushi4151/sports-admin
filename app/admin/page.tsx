import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import TopNav from "@/components/top-nav"
import AdminDashboard from "@/components/admin-dashboard"

export const dynamic = "force-dynamic"

export default async function AdminPage() {
  const cookieStore = await cookies()
  const session = cookieStore.get("admin_session")?.value
  if (session !== "true") redirect("/login")

  return (
    <main className="min-h-dvh">
      <TopNav />
      <section className="p-4 md:p-6 lg:p-8">
        <AdminDashboard />
      </section>
    </main>
  )
}
