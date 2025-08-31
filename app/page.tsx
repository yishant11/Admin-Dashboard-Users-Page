import Link from "next/link"

export default function Home() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-start gap-6 p-6">
      <h1 className="text-pretty text-2xl font-semibold">Admin Dashboard</h1>
      <p className="text-muted-foreground">Open the Users table to see 100 seeded mock users.</p>
      <Link
        className="inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground"
        href="/users"
      >
        Go to Users
      </Link>
    </main>
  )
}
