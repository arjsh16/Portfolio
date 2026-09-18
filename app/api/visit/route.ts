import { incrementVisitorCount } from "@/lib/visitor-store"

export async function GET() {
  const stats = incrementVisitorCount()

  return Response.json({
    success: true,
    month: stats.month,
    count: stats.count,
  })
}
