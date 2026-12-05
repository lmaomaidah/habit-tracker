# Habit Tracker

**Group:** G17 · **Topic:** 42 — Habit tracker · CS4032 Web Programming semester project

| Name | Roll number |
|------|-------------|
| Maidah Bint E Junaid | 24I-2116 |
| Alisha Javed | 24I-2063 |
| Umm e Hani | 24I-2113 |

## About

Habit Tracker is a full-stack Next.js app for building daily habits. Users add their own habits, tick them off each day and build streaks that are saved to their account. Coaches run challenges anyone can join, and admins manage accounts, roles and categories. Data lives in MongoDB through Prisma, and login uses Auth.js with email and password or GitHub.

Stack: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS, Prisma, MongoDB Atlas, Auth.js v5, Zod, Vercel AI SDK.

## Setup

```bash
npm install
cp .env.example .env        # then fill in the values (see below)
npx prisma db push          # creates the collections and indexes in MongoDB
npx prisma db seed          # test accounts and sample data
npm run dev
```

Open http://localhost:3000.

**Why `db push` and not `migrate dev`:** Prisma Migrate doesn't support MongoDB, so there is no `prisma/migrations` folder. For MongoDB, Prisma applies `prisma/schema.prisma` with `npx prisma db push` instead (see the Prisma docs on MongoDB).

### Environment variables (`.env`)

| Variable | What it is |
|----------|------------|
| `DATABASE_URL` | MongoDB Atlas connection string (must include the database name) |
| `AUTH_SECRET` | random secret for signing session cookies, made with `npx auth secret` |
| `AUTH_GITHUB_ID`, `AUTH_GITHUB_SECRET` | GitHub OAuth app, callback `http://localhost:3000/api/auth/callback/github` |
| `AI_GATEWAY_API_KEY` | Vercel AI Gateway key, used by the habit ideas page |
| `GOOGLE_GENERATIVE_AI_API_KEY` | optional: a free Gemini key from Google AI Studio; when set, the habit ideas page uses Gemini instead |

## Test logins

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@test.com | Admin@123 |
| Coach | coach@test.com | Coach@123 |
| User | user@test.com | User@123 |
| Second user (to test ownership) | ali@test.com | User@123 |

## Roles

| Role | Can do |
|------|--------|
| USER | add, edit and delete own habits, tick them off daily, join and leave challenges, get AI habit ideas |
| COACH | everything a user can, plus create challenges, see who joined, delete own challenges (`/coach`) |
| ADMIN | everything, plus change roles, see and delete any habit, add and remove categories, delete any challenge (`/admin`) |

## Pages

| Route | Access | Shows |
|-------|--------|-------|
| `/` | public | home page, today's check-in count, latest challenges |
| `/about` | public | what the app is |
| `/challenges` | public | all challenges, search with `?q=` |
| `/challenges/[id]` | public (join needs login) | one challenge, join/leave, delete for its coach or an admin |
| `/login`, `/register` | logged out only | login (email/password or GitHub) and sign up |
| `/forbidden` | public | 403 page for the wrong role |
| `/dashboard` | login | today's check-off list with streaks, your challenges |
| `/dashboard/habits` | login | your habits with search and category filter |
| `/dashboard/habits/new` | login | add a habit |
| `/dashboard/habits/[id]` | login, owner only | one habit, edit and delete (another user's id shows 404) |
| `/dashboard/habits/[id]/edit` | login, owner only | edit form |
| `/dashboard/suggest` | login | AI habit ideas |
| `/coach` | coach or admin | create challenges, see participants |
| `/admin` | admin | users and roles |
| `/admin/habits` | admin | every user's habits |
| `/admin/categories` | admin | add and remove categories |

`proxy.ts` sends logged-out users from `/dashboard/*`, `/coach/*` and `/admin/*` to `/login?callbackUrl=...`, sends logged-in users away from `/login` and `/register`, and sends the wrong roles to `/forbidden`. Every page, route handler and server action checks the session and role again on the server.

## API

All errors are JSON: `{ "error": "message" }`, with `details` per field for validation errors. Status codes: 200/201 success, 400 invalid input, 401 not logged in, 403 wrong role, 404 not found (including someone else's habit), 500 server error.

| Method | Path | Auth | Role | Body | Response |
|--------|------|------|------|------|----------|
| GET | `/api/habits?q=&category=&page=` | yes | any | | `{ habits, page, total }`, your habits, 10 per page |
| POST | `/api/habits` | yes | any | `{ name, description?, categoryId, timesPerWeek }` | 201, the new habit |
| GET | `/api/habits/:id` | yes | owner (or admin) | | the habit with `streak` and `doneToday` |
| PATCH | `/api/habits/:id` | yes | owner (or admin) | any habit fields | the updated habit |
| DELETE | `/api/habits/:id` | yes | owner (or admin) | | `{ message }` |
| POST | `/api/habits/:id/checkin` | yes | owner | | 201, `{ habitId, date, done: true }` |
| DELETE | `/api/habits/:id/checkin` | yes | owner | | `{ habitId, date, done: false }` |
| GET | `/api/categories` | no | | | list of categories |
| POST | `/api/categories` | yes | admin | `{ name, color }` | 201, the new category |
| GET | `/api/challenges?q=` | no | | | list with participant counts |
| POST | `/api/challenges` | yes | coach, admin | `{ title, description, durationDays }` | 201, the new challenge |
| POST | `/api/challenges/:id/join` | yes | any | | 201, `{ joined: true }` |
| DELETE | `/api/challenges/:id/join` | yes | any | | `{ joined: false }` |
| GET | `/api/admin/users` | yes | admin | | users without password hashes |
| GET, POST | `/api/auth/*` | | | | Auth.js (login, logout, GitHub callback) |

## Database

ERD: [`docs/erd.png`](docs/erd.png). Five models: User (with `role`), Category, Habit, CheckIn and Challenge.

- one-to-many: User → Habit, Category → Habit, Habit → CheckIn, User (coach) → Challenge
- many-to-many: User ↔ Challenge (people who joined)

Passwords are stored only as bcrypt hashes, and API responses use Prisma `select` so hashes are never sent.

## Contribution

Each member owns one area: they built it, they explain it in the video, and their commits are in that area.

| Member | Area | Files |
|--------|------|-------|
| Maidah Bint E Junaid | Database, login and proxy | `prisma/schema.prisma`, `prisma/seed.ts`, `lib/prisma.ts`, `auth.ts`, `actions/auth.ts`, `proxy.ts`, `lib/session.ts`, login and register pages, GitHub login, Vercel and Atlas setup |
| Alisha Javed | API and habits | `app/api/*`, `lib/api.ts`, `lib/habits.ts`, `lib/validation.ts`, `actions/habits.ts`, `/dashboard/habits` pages, loading and error screens |
| Umm e Hani | Roles, challenges and AI | `/admin` pages and `actions/admin.ts`, `/coach` and `/challenges` pages and `actions/challenges.ts`, the Today check-off list, AI habit ideas (`actions/suggest.ts`) |

## Links

- Repository: https://github.com/lmaomaidah/habit-tracker
- Live site: https://habit-tracker-g17-live.vercel.app
- Video: _add Google Drive or YouTube link_

## AI tools used

- Claude Code: wrote much of the backend and page code with us (schema, auth, API routes, server actions, pages), tested it, drew the ERD, and helped write this README and with Git
- Vercel AI SDK with Claude Haiku 5.5 through AI Gateway, or Gemini when a Gemini key is set: powers the habit ideas page in the app
