import { NextResponse } from "next/server"
import { athletes } from "@/data/athletes"

export async function GET() {
  return NextResponse.json(athletes)
}
