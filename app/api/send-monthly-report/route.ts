import { maybeSendMonthlyVisitorReport } from "@/lib/visitor-store"

export async function GET() {
  const result = await maybeSendMonthlyVisitorReport()
  return Response.json(result)
}
