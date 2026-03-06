# Hardware Inventory Dashboard

A small **Next.js** full-stack app for managing computer hardware inventory (CPUs, GPUs, RAM, Storage, etc.). Add, edit, delete, and view products with API routes and a SQLite database.

## Stack

- **Next.js 16** (App Router)
- **React 19**
- **Prisma 7** + SQLite (`better-sqlite3`) — no external DB server
- **Tailwind CSS 4**
- **TypeScript**

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Use **Add product** to create items, **Edit** / **Delete** from the table.

## API

| Method | Route | Description |
|--------|--------|-------------|
| GET | `/api/products` | List all products |
| POST | `/api/products` | Create product (body: name, category, brand?, quantity?, price?, description?) |
| GET | `/api/products/[id]` | Get one product |
| PUT | `/api/products/[id]` | Update product |
| DELETE | `/api/products/[id]` | Delete product |

## Database

- SQLite file: `prisma/dev.db` (created on first run).
- Migrations: `npx prisma migrate dev`
- Prisma Studio: `npx prisma studio`

## Build

```bash
npm run build
npm start
```
