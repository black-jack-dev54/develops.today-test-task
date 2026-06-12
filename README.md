# Quiz Builder

A full-stack application for building, browsing and managing quizzes with three
question types (`boolean`, `input`, `checkbox`).

```
.
├── backend    # Node.js + Express + TypeScript + Prisma 6 (SQLite)
└── frontend   # React + TypeScript + Vite + TanStack Router/Query + Zustand + Tailwind v4
```

---

## Why this stack (Express + React/Vite, not NestJS + Next.js)

This is a **deliberate fit-to-scope decision**, not avoidance — NestJS and Next.js
are excellent, and for the problems they're built for they'd be my first pick.
The point is matching the tool to *this* problem: a small, well-bounded CRUD API
plus an interactive single-page app.

### Express over NestJS

| | |
| --- | --- |
| **What NestJS is great at** | Large, long-lived, multi-team backends: a DI container, decorators, modules, guards/interceptors/pipes, first-class microservices & GraphQL. That structure pays for itself at scale. |
| **Why it's overkill here** | For a 4-endpoint CRUD service the framework's ceremony (DI graph, decorators, metadata) adds indirection that hides the actual request → validate → service → DB flow. More moving parts, bigger dependency surface, slower cold start in a container. |
| **What we did instead** | Got the same clean structure *by discipline, not by framework*: feature modules (`modules/quizzes/{controller,service,routes,dto,mapper}`), thin controllers, business logic isolated in services, Zod DTO validation, a single central error handler, and route constants. The architecture is intentional, not framework-imposed. |

### React + Vite + TanStack Router over Next.js

| | |
| --- | --- |
| **What Next.js is great at** | SSR/SSG/ISR, React Server Components, server actions, SEO, edge rendering, and unifying front + back in one deployable. Its value is the *server*. |
| **Why it doesn't fit here** | This is a private, interactive CRUD tool — a pure SPA. No SEO surface, no server-rendering benefit; all data is user-driven and fetched client-side. Using Next.js would mean either running a Node server to serve essentially static pages, or using it as a heavier SPA bundler — where Vite is leaner and faster (HMR, build times). |
| **What we did instead** | A static bundle (Vite) served by nginx — cacheable, CDN-friendly, trivially scalable, and **cleanly decoupled** from the API (separate build artifacts, separate scaling). Each library does one job well: **TanStack Router** (typed, file-based routing), **TanStack Query** (server state/caching/optimistic updates), **Zustand** (local UI state). |

**In short:** small bounded scope → focused, composable libraries over batteries-included
frameworks. The codebase still demonstrates real architecture (modular backend, FSD
frontend); it just doesn't pay a framework tax it wouldn't recoup at this size.

---

## Prerequisites

- **Node.js >= 20** — the frontend build toolchain (TanStack Router codegen)
  requires it; the backend itself runs on 18+. Tested on v22.
- npm
- (optional) Docker + Docker Compose, to run everything in containers

## Run with Docker (recommended)

From the repository root:

```bash
docker compose up --build
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:4000

The frontend container is **nginx** serving the built SPA; it also proxies
`/api/*` to the backend on the internal compose network (so there's no CORS and
no hardcoded backend host in the bundle). On its **first** boot the backend runs
`prisma migrate deploy` and seeds one sample quiz.

### Where does `dev.db` live?

SQLite is just a file, so it must NOT live inside the (ephemeral) container — it
is stored on a named volume `quiz-db`, mounted at `/data`, with
`DATABASE_URL=file:/data/dev.db`. This means **the database survives container
restarts and rebuilds**. The one-time seed is guarded by a `/data/.seeded`
marker so restarts never wipe or duplicate data.

```bash
docker compose down            # stop containers — DATA IS KEPT (volume persists)
docker compose down -v         # stop AND delete the database volume (fresh start)
```

---

## Run locally (without Docker)

### 1. Backend

```bash
cd backend
cp .env.example .env          # configure DATABASE_URL / PORT
npm install
npm run db:migrate            # create the SQLite database + run migrations
npm run db:seed               # insert a sample quiz
npm run dev                   # http://localhost:4000
```

The backend uses **SQLite** through **Prisma**, so there is nothing to install or
boot — the database is a single file (`backend/prisma/dev.db`) created by the
migration step.

| Command              | Description                                  |
| -------------------- | -------------------------------------------- |
| `npm run db:migrate` | Apply migrations (creates the DB if absent)  |
| `npm run db:seed`    | Seed a sample quiz                           |
| `npm run db:studio`  | Open Prisma Studio to inspect the data       |
| `npm run db:reset`   | Drop, re-migrate and re-seed the database    |

Want PostgreSQL instead? Switch `provider` to `postgresql` in
`prisma/schema.prisma`, point `DATABASE_URL` at your instance, and re-run
`npm run db:migrate`. The application code is database-agnostic.

### 2. Frontend

```bash
cd frontend
cp .env.example .env          # VITE_API_URL points at the backend
npm install
npm run dev                   # http://localhost:5173
```

---

## API

| Method   | Path           | Description                                   |
| -------- | -------------- | --------------------------------------------- |
| `POST`   | `/quizzes`     | Create a quiz with its questions              |
| `GET`    | `/quizzes`     | List quizzes (`title` + question count)       |
| `GET`    | `/quizzes/:id` | Get a single quiz with its questions          |
| `DELETE` | `/quizzes/:id` | Delete a quiz                                 |

Health check: `GET /health`.

## Question model

```ts
type Question = {
  id: string;
  type: "boolean" | "input" | "checkbox";
  title: string;
  options?: string[];                       // checkbox only
  correctAnswers?: string[] | boolean | string;
};
```

- `boolean`  → `correctAnswers: boolean`
- `input`    → `correctAnswers: string`
- `checkbox` → `options: string[]`, `correctAnswers: string[]`

Question types are normalized in the database: a `QuestionType` lookup table
(referenced by FK, `name` unique) instead of an enum (SQLite has none), `Option`
rows for checkbox choices (`isCorrect` flag), and scalar `correctBoolean` /
`correctText` columns for the other types — no JSON-in-a-string.

---

## Project structure

### Backend — feature-modular

```
backend/src/
├── modules/
│   └── quizzes/                # one self-contained feature module
│       ├── quizzes.controller.ts   # HTTP layer (thin)
│       ├── quizzes.service.ts      # business logic
│       ├── quizzes.routes.ts       # route wiring
│       ├── quizzes.dto.ts          # Zod validation schemas
│       ├── quizzes.mapper.ts       # DB <-> API shape translation
│       └── quizzes.types.ts        # response types
├── shared/
│   ├── config/env.ts           # env validation (Zod)
│   ├── constants/routes.ts     # route path constants
│   ├── db/prisma.ts            # Prisma client singleton
│   ├── middleware/             # validate(), error handler
│   └── utils/http-error.ts
├── app.ts                      # builds the Express app
└── server.ts                   # starts it (listen + graceful shutdown)
```

### Frontend — Feature-Sliced Design (FSD)

Layers depend only downward (`app → pages → widgets → features → entities → shared`):

```
frontend/src/
├── app/        # composition: entry, providers, routing (routes/), layouts
├── pages/      # one component per route (home, quiz-list, quiz-detail, create-quiz)
├── widgets/    # composite UI blocks (header)
├── features/   # user scenarios w/ own model+api+ui (quiz-create, quiz-delete, theme-toggle)
├── entities/   # business entity `quiz` (api, model/types, ui: QuestionView, QuizRow)
└── shared/     # domain-agnostic: ui kit, api client, lib (cn, useMediaQuery)
```

## Notable implementation details

- **Optimistic delete** — removing a quiz updates the list instantly and rolls
  back on error (TanStack Query `onMutate`/`onError`).
- **Themed design** — brand color `rgb(255,93,0)`, light/dark theme via Tailwind v4
  `@theme inline` semantic tokens (no flash on load).
- **Custom `Select`** — anchored dropdown on desktop, slide-up bottom sheet on
  mobile (built from scratch with `createPortal`, no UI library).
- **Responsive & accessible** — keyboard navigation, focus rings, mobile layouts.
