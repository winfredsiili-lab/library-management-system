# Development Setup

## Prerequisites

- Node.js 18 or newer
- npm
- PostgreSQL, or a hosted PostgreSQL database
- Git

## 1. Install Dependencies

Run the installers separately for the API and client:

```bash
cd api
npm install

cd ../client
npm install
```

## 2. Configure the API

Create `api/.env` with:

```dotenv
DATABASE_URL="postgresql://<user>:<password>@<host>:<port>/<database>?schema=public"
JWT_SECRET="replace-with-a-long-random-secret"
CLIENT_URL="http://localhost:5173"
PORT=3000

SEED_LIBRARIAN_PASSWORD="replace-with-a-strong-librarian-password"
SEED_PATRON_PASSWORD="Patron12345!"
```

`DATABASE_URL` is required. `JWT_SECRET` must be set to a non-empty value. `CLIENT_URL` may contain a comma-separated list of allowed browser origins. When it is empty or unset, local CORS allows all origins.

Generate a JWT secret locally:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

## 3. Initialize PostgreSQL

From `api/`:

```bash
npx prisma migrate dev
npm run prisma:seed
```

The seed creates the librarian and patron accounts plus sample genres and books. Patron credentials default to `patron@library.test` / `Patron12345!`. The librarian password comes from `SEED_LIBRARIAN_PASSWORD`.

Useful Prisma commands:

```bash
npm run prisma:migrate
npm run prisma:studio
npm run prisma:seed
```

## 4. Configure the Client

Create `client/.env.local` with:

```dotenv
VITE_API_URL="http://localhost:3000"
```

The client falls back to `http://localhost:3000` when this variable is not set.

## 5. Start the Applications

Start the API:

```bash
cd api
npm run start:dev
```

Start the client in another terminal:

```bash
cd client
npm run dev
```

The default client URL is `http://localhost:5173`. The API listens on `http://localhost:3000` unless `PORT` changes it.

Verify the API:

```bash
curl http://localhost:3000/
curl http://localhost:3000/books
```

## 6. Build for Production

API:

```bash
cd api
npm run build
npm run start:prod
```

Client:

```bash
cd client
npm run build
npm run preview
```

The client build output is `client/dist`.
## Security Notes

- Never commit `.env` or `.env.local` files to GitHub.
- Never expose database credentials or JWT secrets.
- Use strong, unique passwords for production accounts.
- Configure production environment variables through the hosting providers.
- Demo accounts and passwords are intended for development and approved demonstrations only.