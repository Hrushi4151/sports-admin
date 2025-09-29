import { cookies } from "next/headers"
import { notFound, redirect } from "next/navigation"
import TopNav from "@/components/top-nav"
import { athletes } from "@/data/athletes"
import AthleteDetails from "@/components/athlete-details"

export const dynamic = "force-dynamic"

export default async function AthleteDetailsPage({
  params,
}: {
  params: { id: string }
}) {
  const cookieStore = await cookies()
  const session = cookieStore.get("admin_session")?.value
  if (session !== "true") redirect("/login")

  const athlete = athletes.find((a) => a.id === params.id)
  if (!athlete) return notFound()

  return (
    <main className="min-h-dvh">
      <TopNav />
      <section className="p-4 md:p-6 lg:p-8">
        <AthleteDetails athlete={athlete} />
      </section>
    </main>
  )
}
