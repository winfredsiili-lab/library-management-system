# Deployment

_Fill this in as you deploy. Graders read the "Issues resolved" tables, so record every problem you hit._

**Deployed commit:** _TODO (git tag `v1.0` + short hash)_

## 1. Database (PostgreSQL)

- Provider: Neon (separate `production` branch/database, not the development one)
- Use a **new, empty database for this project** (do not point at a database from another project).
- Copy the **direct** connection string (not the `-pooler` one, which can break migrations) into `DATABASE_URL`, and include `?sslmode=require`.

## 2. API (`api/`)

- Host: Render (free web service, Frankfurt region) · Live URL: https://library-management-system-sdr6.onrender.com · Root directory: `api`
- Build command: `npm install && npm run build` (`postinstall` runs `prisma generate`)
- Start command: `npx prisma migrate deploy && node dist/main`
- Environment variables:

| Name | Value |
|---|---|
| `DATABASE_URL` | production connection string |
| `JWT_SECRET` | a new long random string (never reuse another project's) |
| `CLIENT_URL` | the exact deployed client URL(s), comma-separated, no spaces and no trailing slash, e.g. `https://library-management-system-ashen-chi-77.vercel.app`. Every Vercel deployment also has its own address, so add any extra address you test from |
| `SEED_LIBRARIAN_PASSWORD` | only needed when seeding |

- Apply migrations to production, then seed once, deliberately, from your machine:
  ```bash
  cd api
  DATABASE_URL="<production direct string>" npx prisma migrate deploy
  DATABASE_URL="<production direct string>" SEED_LIBRARIAN_PASSWORD="<strong password>" npx prisma db seed
  ```
  If the build fails with `nest: not found`, set the Render variable `NPM_CONFIG_PRODUCTION` to `false` and redeploy.
- Health check: open the API URL in a browser; it should respond (`Hello World!`), and `/books` should list the seeded books.

### Issues resolved (API)

| Symptom | Cause | Fix |
|---|---|---|
| `TypeError: JwtStrategy requires a secret or key` when starting the API | `JWT_SECRET` was an empty string in `.env` (`.env.example` ships it empty) | Generate a secret with `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"` and paste it into `.env` |
| Browser blocked every request with a CORS error | `CLIENT_URL` was empty, so no origin was allowed | Set `CLIENT_URL` to the exact client URL; `main.ts` now ignores an empty value |
| `ts-node prisma/seed.ts` failed on the production database | _TODO: record the actual cause and fix (e.g. migrations not applied yet: run `prisma migrate deploy` first)_ | |
| Render: `Cannot find module '/opt/render/project/src/api/dist/main'` | `nest build` also compiled `prisma/seed.ts`, so the app was output to `dist/src/main.js` | Added `prisma` to the exclude list in `api/tsconfig.build.json` so the output is `dist/main.js` |
| Requests to `library-management-system.onrender.com` returned 404 | Render added a suffix to the service address | Use the real URL shown in Render (`...-sdr6.onrender.com`) in `VITE_API_URL` |
| Production `/books` returned an empty list | Tables existed but the production database was not seeded | Ran `prisma db seed` with the production `DATABASE_URL` |
| CORS error from a Vercel deployment address | `CLIENT_URL` did not include that exact address | Listed the allowed addresses in `CLIENT_URL`, comma-separated, and test from the production domain |
| _TODO_ | | |

## 3. Client (`client/`)

- Host: Vercel · Live URL: https://library-management-system-ashen-chi-77.vercel.app · Root directory: `client` · Build: `npm run build` · Output: `dist`
- Environment variable: `VITE_API_URL` = `https://library-management-system-sdr6.onrender.com` (no trailing slash). In Vercel set its **Type to Config** (not Secret), keep the `VITE_` name, and **redeploy** after changing it. It is an API address, not a secret.
- Single-page-app rewrite so deep links like `/books/3` work after refresh:
  - Vercel: `client/vercel.json` → `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }`
  - Netlify: `client/public/_redirects` → `/*  /index.html  200`

### Issues resolved (client)

| Symptom | Cause | Fix |
|---|---|---|
| Vercel would not save `VITE_API_URL` as a Secret | `VITE_` values are sent to the browser, so Vercel blocks hiding them | Set the variable's Type to Config |
| Site still called the old API address after changing the variable | Vite reads variables at build time | Redeployed the client after changing `VITE_API_URL` |
| _TODO_ | | |

## 4. Deployment Security and Maintenance

- Keep production database credentials and JWT secrets in Render environment variables.
- Never commit `.env` files, passwords, or private connection strings to GitHub.
- Use a separate production database from development and testing.
- Restrict `CLIENT_URL` to the approved deployed frontend origins.
- Do not expose the librarian password in screenshots, Postman collections, or public documentation.
- Back up important production data before making significant database changes.
- Review deployment logs after each release and record recurring problems in this document.

## 5. Production checklist

- [ ] API URL opens; `GET /books` returns seeded books
- [ ] Client loads; browser console has no CORS errors (`CLIENT_URL` matches exactly)
- [ ] Register, log in, borrow request, return with fine, space booking conflict all work on the **live** site
- [ ] Refreshing `/books/1` does not 404
- [ ] No `.env` or secrets in the repo history
- [ ] Deployed commit = tagged commit on `main`
- [ ] Free-tier API woken up 5 minutes before the demo
