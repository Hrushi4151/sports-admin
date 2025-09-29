import { NextResponse } from "next/server"

const DEMO_CREDENTIALS = {
  "admin@sports.com": "admin123",
  "coach@sports.com": "coach123"
}

export async function POST(req: Request) {
  const { email, password } = await req.json().catch(() => ({}))
  if (DEMO_CREDENTIALS[email as keyof typeof DEMO_CREDENTIALS] === password) {
    const userRole = email === "admin@sports.com" ? "admin" : "coach"
    const res = NextResponse.json({ ok: true, role: userRole })
    const isProd = process.env.NODE_ENV === "production"
    res.cookies.set("admin_session", "true", {
      httpOnly: true,
      sameSite: "lax",
      secure: isProd,
      path: "/",
      maxAge: 60 * 60 * 8, // 8h
    })
    res.cookies.set("user_role", userRole, {
      httpOnly: true,
      sameSite: "lax",
      secure: isProd,
      path: "/",
      maxAge: 60 * 60 * 8, // 8h
    })
    return res
  }
  return NextResponse.json({ message: "Invalid credentials" }, { status: 401 })
}
