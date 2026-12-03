# Deployment

_Fill this in as you deploy. Graders read the "Issues resolved" tables, so record every problem you hit._

**Deployed commit:** _TODO (git tag `v1.0` + short hash)_

## 1. Database (PostgreSQL)

- Provider: _TODO (Neon / Supabase / Render Postgres)_
- Use a **new, empty database for this project** (do not point at a database from another project).
- Copy the connection string into `DATABASE_URL` (include `?sslmode=require` if the provider needs it).

## 2. API (`api/`)

- Host: _TODO (Render / Railway)_ · Root directory: `api`
- Build command: `npm install && npm run build` (`postinstall` runs `prisma generate`)
- Start command: `npx prisma migrate deploy && node dist/main`
- Environment variables:

| Name | Value |
|---|---|
| `DATABASE_URL` | production connection string |
| `JWT_SECRET` | a new long random string (never reuse another project's) |
| `CLIENT_URL` | the exact deployed client URL, e.g. `https://your-app.vercel.app` (no trailing slash) |
| `SEED_LIBRARIAN_PASSWORD` | only needed when seeding |

- Seed once, deliberately (from your machine with the production `DATABASE_URL`, or the host's shell): `npx prisma db seed`
- Health check: open the API URL in a browser; it should respond (`Hello World!`).

### Issues resolved (API)

| Symptom | Cause | Fix |
|---|---|---|
| _TODO_ | | |

## 3. Client (`client/`)

- Host: _TODO (Vercel / Netlify)_ · Root directory: `client` · Build: `npm run build` · Output: `dist`
- Environment variable: `VITE_API_URL` = the deployed API URL (rebuild after changing it).
- Single-page-app rewrite so deep links like `/books/3` work after refresh:
  - Vercel: `client/vercel.json` → `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }`
  - Netlify: `client/public/_redirects` → `/*  /index.html  200`

### Issues resolved (client)

| Symptom | Cause | Fix |
|---|---|---|
| _TODO_ | | |

## 4. Production checklist

- [ ] API URL opens; `GET /books` returns seeded books
- [ ] Client loads; browser console has no CORS errors (`CLIENT_URL` matches exactly)
- [ ] Register, log in, borrow request, return with fine, space booking conflict all work on the **live** site
- [ ] Refreshing `/books/1` does not 404
- [ ] No `.env` or secrets in the repo history
- [ ] Deployed commit = tagged commit on `main`
- [ ] Free-tier API woken up 5 minutes before the demo
