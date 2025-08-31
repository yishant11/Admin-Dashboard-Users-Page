"use client"

import { useMemo, useState } from "react"
import useSWR from "swr"
import { format } from "date-fns"
import { Power, RefreshCw } from "lucide-react"
import type { User } from "../../lib/types"
import { Input } from "../ui/input"
import { Button } from "../ui/button"
import { Badge } from "../ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table"
import { Checkbox } from "../ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select"
import { useToast } from "../../hooks/use-toast"

const fetcher = (url: string) => fetch(url).then((r) => r.json())

type ApiData = { data: { totalCount: number; users: User[] } }

function roleLabel(user: User) {
  // pick the first group's role as primary label
  const r = user.groups[0]?.role
  if (r === "admin") return "Global Administrator"
  if (r === "manager") return "Manager"
  return "Standard User"
}

export default function UsersTable() {
  const [query, setQuery] = useState("")
  const [status, setStatus] = useState("all") // Updated default value to "all"
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [pageIndex, setPageIndex] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const { toast } = useToast()

  const { data, isLoading, error, mutate } = useSWR<ApiData>(
    `/api/users?query=${encodeURIComponent(query)}&status=${status}`,
    fetcher,
    { keepPreviousData: true },
  )

  const allUsers = data?.data.users ?? []
  const totalCount = data?.data.totalCount ?? 0

  const pageUsers = useMemo(() => {
    const start = pageIndex * pageSize
    const end = start + pageSize
    return allUsers.slice(start, end)
  }, [allUsers, pageIndex, pageSize])

  const allOnPageSelected = pageUsers.length > 0 && pageUsers.every((u) => selected.has(u.id))
  const someOnPageSelected = pageUsers.some((u) => selected.has(u.id))

  function toggleAllOnPage() {
    const next = new Set(selected)
    if (allOnPageSelected) {
      pageUsers.forEach((u) => next.delete(u.id))
    } else {
      pageUsers.forEach((u) => next.add(u.id))
    }
    setSelected(next)
  }

  function toggleOne(id: string) {
    const next = new Set(selected)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    setSelected(next)
  }

  async function handleToggleStatus(user: User) {
    const next = user.status === "active" ? "inactive" : "active"
    const prevUsers = allUsers
    const optimistic = prevUsers.map((u) => (u.id === user.id ? ({ ...u, status: next } as User) : u))

    await mutate(
      async () => {
        const res = await fetch(`/api/users/${user.id}`, { method: "PATCH" })
        if (!res.ok) throw new Error("Failed to update")
        return { data: { totalCount, users: optimistic } }
      },
      {
        optimisticData: { data: { totalCount, users: optimistic } } as ApiData,
        rollbackOnError: true,
        populateCache: true,
        revalidate: false,
      },
    )

    toast({
      title: "Status updated",
      description: `${user.name} is now ${next}`,
    })
  }

  function resetPagination() {
    setPageIndex(0)
  }

  if (error) {
    return (
      <div className="rounded-md border border-destructive p-3 text-sm">Failed to load users. Please try again.</div>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Controls */}
      <div className="flex items-center gap-3">
        <Input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            resetPagination()
          }}
          placeholder="Search name, email, or group"
          aria-label="Search users"
          className="max-w-xs"
        />
        <Select
          value={status}
          onValueChange={(v: "all" | "active" | "inactive") => {
            // Updated type to include "all"
            setStatus(v)
            resetPagination()
          }}
        >
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="All statuses" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem> {/* Updated value to "all" */}
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="inactive">Inactive</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="outline" size="icon" aria-label="Refresh" onClick={() => mutate()} disabled={isLoading}>
          <RefreshCw className="h-4 w-4" />
        </Button>
        <div className="ml-auto text-sm text-muted-foreground">
          {isLoading ? "Loading…" : `Fetched ${pageUsers.length} of ${totalCount} total rows`}
        </div>
      </div>

      {/* Table */}
      <div className="rounded-md border">
        <Table>
          <TableHeader className="sticky top-0 bg-background">
            <TableRow>
              <TableHead className="w-10">
                <Checkbox
                  checked={allOnPageSelected}
                  onCheckedChange={toggleAllOnPage}
                  aria-label="Select all on page"
                  {...(someOnPageSelected && !allOnPageSelected ? { "data-indeterminate": true } : {})}
                />
              </TableHead>
              <TableHead>Display Name</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Contact Email</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Created</TableHead>
              <TableHead className="w-[80px] text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pageUsers.map((u) => (
              <TableRow key={u.id} data-selected={selected.has(u.id)}>
                <TableCell>
                  <Checkbox
                    checked={selected.has(u.id)}
                    onCheckedChange={() => toggleOne(u.id)}
                    aria-label={`Select ${u.name}`}
                  />
                </TableCell>
                <TableCell className="font-medium">{u.name}</TableCell>
                <TableCell>
                  <Badge variant={u.status === "active" ? "default" : "secondary"}>{u.status}</Badge>
                </TableCell>
                <TableCell className="text-muted-foreground">{u.email}</TableCell>
                <TableCell>{roleLabel(u)}</TableCell>
                <TableCell>{format(new Date(u.createdAt), "dd MMM yyyy, hh:mm a")}</TableCell>
                <TableCell className="text-right">
                  <Button
                    size="icon"
                    variant={u.status === "active" ? "destructive" : "default"}
                    aria-label={u.status === "active" ? "Deactivate user" : "Activate user"}
                    onClick={() => handleToggleStatus(u)}
                  >
                    <Power className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
            {!isLoading && pageUsers.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} className="h-24 text-center text-sm text-muted-foreground">
                  No users found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-muted-foreground">
          Page {pageIndex + 1} of {Math.max(1, Math.ceil(totalCount / pageSize))}
        </div>
        <div className="flex items-center gap-2">
          <Select
            value={String(pageSize)}
            onValueChange={(v) => {
              setPageSize(Number(v))
              setPageIndex(0)
            }}
          >
            <SelectTrigger className="w-[120px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[10, 20, 30, 50].map((n) => (
                <SelectItem key={n} value={String(n)}>
                  {n} / page
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={() => setPageIndex((p) => Math.max(0, p - 1))} disabled={pageIndex === 0}>
            Previous
          </Button>
          <Button
            variant="outline"
            onClick={() => setPageIndex((p) => Math.min(p + 1, Math.max(0, Math.ceil(totalCount / pageSize) - 1)))}
            disabled={pageIndex >= Math.ceil(totalCount / pageSize) - 1}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  )
}
