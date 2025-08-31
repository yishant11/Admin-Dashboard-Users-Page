import { NextResponse } from "next/server"
import { toggleUserStatus } from "../../../../lib/store"

export async function PATCH(_request: Request, { params }: { params: { id: string } }) {
  const updated = toggleUserStatus(params.id)
  if (!updated) {
    return NextResponse.json({ error: "User not found" }, { status: 404 })
  }
  return NextResponse.json({ data: updated })
}

export const POST = PATCH
