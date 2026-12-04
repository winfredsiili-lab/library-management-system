# Troubleshooting

## API Does Not Start

**JWT secret error**

Set a non-empty `JWT_SECRET` in `api/.env` or in the Render environment:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

**Cannot find `dist/main.js`**

Run `npm run build` and confirm `api/dist/main.js` exists. Ensure `api/tsconfig.build.json` excludes `prisma`, preventing seed code from changing the build root.

## Database Failures

**Prisma cannot connect**

Verify `DATABASE_URL` is the direct PostgreSQL connection string and includes `?sslmode=require` for Neon. Do not use the pooler URL for migrations.

**Tables or sample books are missing**

Apply migrations and seed:

```bash
cd api
npx prisma migrate deploy
npm run prisma:seed
```

## CORS Rejections

Set `CLIENT_URL` to the exact browser origin, without a trailing slash:

```dotenv
CLIENT_URL="https://library-management-system-ashen-chi-77.vercel.app"
```

For multiple origins, use a comma-separated list. Redeploy the API after changing `CLIENT_URL`; an empty value is accepted and falls back to local development behavior.

## Client Calls the Wrong API

Set `VITE_API_URL` in `client/.env.local` locally or in Vercel as a Config variable in production:

```dotenv
VITE_API_URL="https://library-management-system-sdr6.onrender.com"
```

Do not append a trailing slash. Vite reads this value at build time, so redeploy the client after changing it.

## Refreshing a Client Route Returns 404

Configure the SPA rewrite:

- Vercel: `client/vercel.json`
- Netlify: `client/public/_redirects`

Both files redirect unknown paths to `index.html` so React Router can handle the route.

## Login or Authorization Is Rejected

- Confirm the bearer token is stored under `token` in browser local storage.
- Confirm `JWT_SECRET` is the same across API restarts and deployments.
- Confirm the seeded account was created in the database currently used by the API.
- Confirm librarian endpoints are used with a `LIBRARIAN` account, not a `PATRON` account.

## Render Says the Nest CLI Is Missing

Set `NPM_CONFIG_PRODUCTION=false` for the Render build and redeploy. This ensures build dependencies such as `@nestjs/cli` are installed.

## Production API Is Slow or Sleeping

The free-tier service may spin down after inactivity. Wake the API several minutes before a demo and verify `/` and `/books` before presenting.

## Never Expose Secrets

Do not place database URLs, JWT secrets, or librarian passwords in:

- Vite environment variables
- Git-tracked files
- Postman collections
- screenshots or terminal recordings
- documentation examples

Use environment variables or the hosting provider's secret/config settings.
