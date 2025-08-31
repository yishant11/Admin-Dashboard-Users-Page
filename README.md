# Admin Dashboard: Users

A small admin Users page built with Next.js (App Router), TypeScript, Material UI, and Material React Table.

Features:
- Mock API with in-memory store and seeded 100 users.
- Metadata-driven columns, row virtualization, search, and row selection.
- Optimistic Activate/Deactivate with Snackbar feedback.
- SWR for caching and simple error/loading UI.

Endpoints:
- GET /api/users?query=&status=
- PATCH /api/users/:id (POST also supported)


