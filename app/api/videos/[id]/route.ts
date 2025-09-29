import { NextResponse } from "next/server"
import { athletes } from "@/data/athletes"

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const athlete = athletes.find((a) => a.id === params.id)
  if (!athlete) return new NextResponse("Not found", { status: 404 })

  const upstream = await fetch(athlete.videoUrl)
  if (!upstream.ok || !upstream.body) {
    return new NextResponse("Video unavailable", { status: 502 })
  }
  return new NextResponse(upstream.body, {
    headers: {
      "Content-Type": upstream.headers.get("Content-Type") || "video/mp4",
      "Content-Disposition": `attachment; filename="video-${athlete.id}.mp4"`,
    },
  })
}
