export type ColumnMeta =
  | {
      key: "name" | "email"
      header: string
      type: "string"
      width?: number
      sorting?: boolean
      pinned?: "left" | "right"
    }
  | {
      key: "status"
      header: string
      type: "badge"
      width?: number
    }
  | {
      key: "createdAt"
      header: string
      type: "date"
      format?: string
      width?: number
    }
  | {
      key: "groups"
      header: string
      type: "chiplist"
      width?: number
    }

export const columnMetadata: ColumnMeta[] = [
  { key: "name", header: "Name", type: "string", pinned: "left", width: 220, sorting: true },
  { key: "email", header: "Email", type: "string", width: 260, sorting: true },
  { key: "status", header: "Status", type: "badge", width: 120 },
  { key: "createdAt", header: "Joined", type: "date", format: "yyyy-MM-dd", width: 140 },
  { key: "groups", header: "Groups", type: "chiplist", width: 280 },
]
