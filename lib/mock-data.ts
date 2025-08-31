import type { Group, User } from "./types"

const firstNames = [
  "Aizen",
  "Zoro",
  "Natsu",
  "Sakamoto",
  "Luffy",
  "Rocky",
  "Harry",
  "Dumbledore",
  "Siraj",
  "Savita",
  "Rin",
  "Maya",
  "Ken",
  "Yuki",
  "Noah",
  "Emma",
  "Olivia",
  "Ava",
  "Mia",
  "Liam",
  "Ethan",
  "Lucas",
  "Mason",
  "Leo",
  "Isla",
  "Ivy",
  "Aria",
  "Eli",
  "Ezra",
  "Owen",
  "Cole",
  "Zane",
  "Nora",
  "Lara",
  "Cora",
  "June",
  "Skye",
  "Rhea",
  "Iris",
  "Ada",
  "Pia",
  "Ana",
  "Milo",
  "Nico",
  "Zia",
  "Kai",
  "Kian",
  "Rey",
  "Nova",
]

const lastNames = [
  "Kurosaki",
  "Smith",
  "Johnson",
  "Williams",
  "Brown",
  "Jones",
  "Miller",
  "Davis",
  "Garcia",
  "Rodriguez",
  "Wilson",
  "Martinez",
  "Anderson",
  "Taylor",
  "Thomas",
  "Hernandez",
  "Moore",
  "Martin",
  "Jackson",
  "Thompson",
]

const groupPool: Array<Omit<Group, "id">> = [
  { name: "Global Admins", role: "admin" },
  { name: "Ops Managers", role: "manager" },
  { name: "Standard User Group", role: "member" },
  { name: "Read Only", role: "member" },
]

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

function randomEmail(name: string) {
  const handle = name.toLowerCase().replace(/\s+/g, ".")
  const domains = ["example.com", "acme.io", "vegam.co", "company.org"]
  return `${handle}@${pick(domains)}`
}

function randomDateWithin(days = 365): string {
  const now = Date.now()
  const past = now - Math.floor(Math.random() * days) * 24 * 60 * 60 * 1000
  return new Date(past).toISOString()
}

function uid(prefix = ""): string {
  return `${prefix}${Math.random().toString(36).slice(2, 10)}${Math.random().toString(36).slice(2, 6)}`
}

export function generateUsers(count = 100): User[] {
  const users: User[] = []
  for (let i = 0; i < count; i++) {
    const name = `${pick(firstNames)} ${pick(lastNames)}`
    const groupsCount = 1 + Math.floor(Math.random() * 3)
    const groups: Group[] = Array.from({ length: groupsCount }).map(() => {
      const base = pick(groupPool)
      return { id: uid("grp_"), name: base.name, role: base.role }
    })
    users.push({
      id: uid("usr_"),
      name,
      email: randomEmail(name),
      status: Math.random() > 0.2 ? "active" : "inactive",
      createdAt: randomDateWithin(540),
      groups,
    })
  }
  return users
}
