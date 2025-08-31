import UsersTable from "../../components/users/users-table"

export const metadata = {
  title: "Admin • Users",
}

export default function Page() {
  return (
    <main className="p-6">
      <h1 className="mb-4 text-pretty text-lg font-medium">Users</h1>
      <UsersTable />
    </main>
  )
}
