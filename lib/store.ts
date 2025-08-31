import type { User } from "./types"
import { generateUsers } from "./mock-data"

const USERS: User[] = generateUsers(100)

export type UserQuery = {
  query?: string
  status?: "" | "active" | "inactive"
}

function matchesQuery(u: User, q: string) {
  const needle = q.toLowerCase()
  if (u.name.toLowerCase().includes(needle)) return true
  if (u.email.toLowerCase().includes(needle)) return true
  if (u.groups.some((g) => g.name.toLowerCase().includes(needle))) return true
  return false
}

export function getUsers(params: UserQuery = {}) {
  const { query = "", status = "" } = params
  let filtered = USERS
  if (query.trim()) {
    filtered = filtered.filter((u) => matchesQuery(u, query.trim()))
  }
  if (status === "active" || status === "inactive") {
    filtered = filtered.filter((u) => u.status === status)
  }
  return { totalCount: filtered.length, users: filtered }
}

export function toggleUserStatus(id: string) {
  const idx = USERS.findIndex((u) => u.id === id)
  if (idx === -1) return null
  const current = USERS[idx]
  const next = current.status === "active" ? "inactive" : "active"
  USERS[idx] = { ...current, status: next }
  return USERS[idx]
}
