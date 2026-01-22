# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
yarn dev      # Start Vite dev server with HMR
yarn build    # TypeScript check + Vite production build
yarn lint     # Run ESLint
yarn preview  # Preview production build locally
```

Package manager: Yarn 1.22.22

## Architecture

**Tech Stack:** React 19, TypeScript, Vite 7, Tailwind CSS 4, TanStack Router

### Routing (`src/routes/`)

Uses TanStack Router with file-based routing (via `@tanstack/router-plugin`):
- `src/routes/__root.tsx` - Root route with Outlet
- `src/routes/_authenticated.tsx` - Layout for authenticated routes (redirects to /login if unauthenticated)
- `src/routes/_authenticated/index.tsx` - Dashboard home (`/`)
- `src/routes/_authenticated/about.tsx` - About page (`/about`)
- `src/routes/login.tsx` - Login page (standalone, no layout wrapper)
- `src/routeTree.gen.ts` - Auto-generated route tree (do not edit)

Navigation uses `Navigate` component and `Link` from `@tanstack/react-router`.

### API & Authentication

- Backend client: `@extropysk/payload` configured in `src/lib/utils/payload.ts`
- Environment variable: `VITE_PAYLOAD_BASE_URL`
- Auth hooks in `src/hooks/user.ts`: `useUserQuery`, `useLoginMutation`, `useLogoutMutation`
- Session cached in sessionStorage (`src/lib/utils/storage.ts`)

### State Management

- **Server state:** TanStack React Query (configured in `src/main.tsx` with global error toasts)
- **Forms:** React Hook Form + Zod validation
- **Theme:** ThemeProvider context (`src/components/theme-provider.tsx`)

### UI Components

- Shadcn/ui (new-york style) in `src/components/ui/`
- To add components: `npx shadcn@latest add <component>`
- Icon libraries: Lucide React, Tabler Icons
- Styling utility: `cn()` from `src/lib/utils/style.ts`

### Key Patterns

- Data tables use TanStack React Table with dnd-kit for drag-and-drop reordering
- i18n via i18next (translations in `src/i18n/en/`)
- Path alias: `@/*` maps to `src/*`
