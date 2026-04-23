import { NextResponse } from "next/server"
import { fetchTodaysWordWithFallback } from "@/lib/dictionary"

export async function GET() {
  const date = new Date().toISOString().split("T")[0]
  const word = await fetchTodaysWordWithFallback(date)
  return NextResponse.json(word)
}
