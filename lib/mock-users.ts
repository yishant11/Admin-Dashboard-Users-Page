import type { Group, User } from "./types"

const groupNames = ["Engineering", "Sales", "Marketing", "Support", "HR", "Finance", "Operations", "Product"]

const roles: Group["role"][] = ["admin", "manager", "member"]

function titleCase(s: string) {
  return s.replace(/\b\w/g, (c) => c.toUpperCase())
}

function pick<T>(list: T[], idx: number) {
  return list[idx % list.length]
}

function makeGroup(i: number): Group {
  const name = pick(groupNames, i)
  const role = pick(roles, i + 1)
  return {
    id: `g_${i.toString().padStart(3, "0")}`,
    name,
    role,
  }
}

function makeName(i: number) {
  const first = pick(["alex", "sam", "jordan", "harper", "taylor", "morgan", "reese", "stevie", "casey", "jamie"], i)
  const last = pick(
    ["lee", "kim", "patel", "garcia", "miller", "brown", "rodriguez", "nguyen", "wilson", "cooper"],
    i + 3,
  )
  return titleCase(`${first} ${last}`)
}

function makeEmail(name: string, i: number) {
  const slug = name.toLowerCase().replace(/\s+/g, ".")
  const domain = pick(["example.com", "acme.io", "contoso.dev"], i)
  return `${slug}${i}@${domain}`
}

function randomDateWithinDays(i: number, days = 365) {
  // deterministic-ish: spread across the window
  const now = Date.now()
  const offset = ((i + 17) % days) * 24 * 60 * 60 * 1000
  return new Date(now - offset).toISOString()
}

function makeUser(i: number): User {
  const name = makeName(i)
  const groupsCount = (i % 3) + 1 // 1..3 groups
  const groups: Group[] = Array.from({ length: groupsCount }, (_, k) => makeGroup(i + k))
  const status: User["status"] = i % 5 === 0 ? "inactive" : "active"
  return {
    id: `u_${(i + 1).toString().padStart(3, "0")}`,
    name,
    email: makeEmail(name, i + 1),
    status,
    createdAt: randomDateWithinDays(i),
    groups,
  }
}

export function makeUsers(count = 100): User[] {
  return Array.from({ length: count }, (_, i) => makeUser(i))
}

// Export a ready-to-use list
export const MOCK_USERS: User[] = makeUsers(100)
