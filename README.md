# ProductHub

A modern product management app with CRUD operations, smart caching, and performance optimizations.

## Tech Stack

**React 19** • **TypeScript** • **Vite** • **Tailwind CSS 4** • **TanStack Query** • **Zustand** • **React Hook Form + Zod**

## What's Inside

- **Smart Caching** — TanStack Query handles caching, background refetching, and optimistic updates
- **Global State** — Zustand for theme and modal state with zero boilerplate
- **Form Validation** — Zod schemas integrated with React Hook Form
- **Performance** — Lazy loading, memoization, debounced search, staggered animations
- **Dark Mode** — Persistent theme with smooth transitions
- **Error Handling** — Error boundaries with recovery options

## Folder Structure

```
src/
├── components/
│   ├── common/      → Reusable UI (Button, Modal, Input...)
│   ├── layout/      → Header, Layout wrapper
│   └── products/    → ProductCard, ProductForm, ProductGrid
├── hooks/           → useProducts, useDebounce, useImageUpload
├── lib/             → API client, utilities, constants
├── pages/           → Route components (lazy loaded)
├── services/        → API service layer
├── stores/          → Zustand stores (theme, modal)
└── types/           → TypeScript definitions
```

## API

Using [DummyJSON](https://dummyjson.com) — a free mock API.

| Action | Endpoint |
|--------|----------|
| List | `GET /products` |
| Search | `GET /products/search?q=...` |
| Create | `POST /products/add` |
| Update | `PUT /products/:id` |
| Delete | `DELETE /products/:id` |

> Data persists locally via localStorage since the API is mock-only.

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:5173`

## Scripts

| Command | What it does |
|---------|--------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Type check |
| `npm run format` | Format with Prettier |
