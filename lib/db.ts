import { generateUsers } from "./mock-data"
import type { User } from "./types"

let store: { users: User[] } | null = null

function ensure() {
  if (!store) {
    store = { users: generateUsers(100) }
  }
  return store
}

export function listUsers(params: {
  query?: string
  status?: "active" | "inactive" | ""
}): { totalCount: number; users: User[] } {
  const { users } = ensure()
  const q = (params.query || "").toLowerCase().trim()
  const status = params.status || ""
  let filtered = users
  if (q) {
    filtered = filtered.filter(
      (u) =>
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.groups.some((g) => g.name.toLowerCase().includes(q)),
    )
  }
  if (status === "active" || status === "inactive") {
    filtered = filtered.filter((u) => u.status === status)
  }
  return { totalCount: filtered.length, users: filtered }
}

export function toggleUserStatus(id: string): User | null {
  const { users } = ensure()
  const idx = users.findIndex((u) => u.id === id)
  if (idx === -1) return null
  const current = users[idx]
  const next: User = { ...current, status: current.status === "active" ? "inactive" : "active" }
  users[idx] = next
  return next
}
