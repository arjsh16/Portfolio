import { getVisitorStats } from "@/lib/visitor-store"

export async function GET() {
  const stats = getVisitorStats()
  return Response.json({
    month: stats.month,
    count: stats.count,
  })
}
