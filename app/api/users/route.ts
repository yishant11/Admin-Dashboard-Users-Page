import { NextResponse } from "next/server"
import { getUsers } from "../../../lib/store"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get("query") || ""
  const raw = searchParams.get("status") || ""
  const status = (raw === "all" ? "" : raw) as "" | "active" | "inactive"

  const data = getUsers({ query, status })
  return NextResponse.json({
    data: {
      totalCount: data.totalCount,
      users: data.users,
    },
  })
}
