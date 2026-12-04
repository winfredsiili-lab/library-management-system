# Team Decisions Log

One line per decision, newest at the bottom. If it is not written here, it was not decided.

| Date | Decision | Why | Decided by |
|---|---|---|---|
| 2026-12-03 | Backend: NestJS + Prisma + PostgreSQL + JWT | Matches course Weeks 1–5; backend already built | Team |
| 2026-12-03 | Frontend: React + Vite + React Router, state with Context + useReducer | Matches course Weeks 3–4 | Team |
| 2026-12-03 | SDG focus: SDG 4 (Quality Education) | A library widens access to books and study space | Team |
| 2026-12-03 | Advanced feature: book reviews and star ratings | Lowest risk; `Review` model already in schema | Team |
| 2026-12-03 | Fine rate: 50 per day late (KES), 14-day loan | Defined in `borrow-requests.service.ts` | Team |
| 2026-12-04 | Styling: Tailwind CSS with a reusable component kit (Button, Input, Card, Badge, Modal, etc.) | Consistent, responsive UI and faster to build | Team |
| 2026-12-04 | Colour system: indigo brand colour, with separate colours for borrow statuses and genre tags (always with text labels) | Meaningful colour coding that is still accessible | Team |
| 2026-12-04 | Hosting: Neon (database), Render (API), Vercel (client) | Free tiers, simple deploys from GitHub | Team |
| 2026-12-04 | Separate production database branch in Neon | Keeps test data out of the live site | A |
| 2026-12-04 | Book covers from Open Library by ISBN, with a generated fallback tile | No schema or API change needed | Team |
| 2026-12-04 | An empty `CLIENT_URL` is treated as unset in CORS | Local dev was blocked when the value was empty | A |
| 2026-12-04 | Postman collection kept in `docs/postman_collection.json`, without real passwords | Required deliverable; secrets stay out of the repo | A |
| 2026-12-04 | Live URLs: client `https://library-management-system-ashen-chi-77.vercel.app`, API `https://library-management-system-sdr6.onrender.com` | Stable production addresses for the README, Google Doc and demo | Team |
| 2026-12-04 | `VITE_API_URL` stored as a Config variable in Vercel | It is a public API address, not a secret; secrets stay on Render only | B |
| 2026-12-04 | `prisma` excluded from the Nest build (`tsconfig.build.json`) | Build output must be `dist/main.js` for the Render start command | A |
| _add rows as you go_ | | | |