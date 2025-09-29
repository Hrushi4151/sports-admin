"use client"

import { useRouter, usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"

export default function TopNav() {
  const router = useRouter()
  const pathname = usePathname()
  async function logout() {
    await fetch("/api/logout", { method: "POST" })
    router.replace("/login")
  }
  return (
    <header className="sticky top-0 z-20 border-b bg-card/80 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="mx-auto max-w-7xl flex items-center justify-between p-4">
        <div className="flex items-center gap-2">
          <div aria-hidden className="size-6 rounded-sm bg-primary" />
          <p className="font-semibold">
            AI Sports Portal <span className="sr-only">portal</span>
          </p>
        </div>
        <nav aria-label="Primary">
          {(pathname.startsWith("/admin") || pathname.startsWith("/coach")) ? (
            <Button variant="outline" onClick={logout}>
              Log out
            </Button>
          ) : null}
        </nav>
      </div>
    </header>
  )
}
