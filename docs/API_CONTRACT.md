# API Contract

**This file is the source of truth for the frontend.** It describes the backend as built in `api/`.
Change an endpoint → update this file and the Postman collection in the same PR.

- Base URL: `VITE_API_URL` (local: `http://localhost:3000`)
- Format: JSON. Auth: `Authorization: Bearer <access_token>` (token lifetime: 1 hour)
- Validation is strict: **unknown fields are rejected with 400** (`forbidNonWhitelisted`). Send only the fields listed.
- Error shape (NestJS default): `{ "statusCode": 409, "message": "…", "error": "Conflict" }`
  (`message` can be an array of strings for validation errors). Show `message` to the user.
- Status codes: 200/201 ok · 400 validation or invalid transition · 401 missing/invalid token · 403 wrong role · 404 not found · 409 conflict

Roles: `PATRON` (self-registered default) and `LIBRARIAN` (seeded only).

## Auth

| Method | Route | Access | Body | Response |
|---|---|---|---|---|
| POST | `/auth/register` | public | `{ name, email, password }` (password 8–72 chars) | `201 { user, access_token }` — always creates a PATRON. 409 if email exists |
| POST | `/auth/login` | public | `{ email, password }` | `200 { user, access_token }` — 401 on bad credentials. **Max 5 attempts/min/IP** (429 after) |
| GET | `/users/profile` | any user | – | current user `{ id, name, email, role, createdAt, reviews[] }` |

Admin user management (LIBRARIAN only): `GET /users`, `GET /users/:id`, `PATCH /users/:id` (`{ name?, email?, role? }`), `DELETE /users/:id`.

`user` = `{ id, name, email, role, createdAt }` (the password hash is never returned).

## Genres

| Method | Route | Access | Body |
|---|---|---|---|
| GET | `/genres` | public | – |
| GET | `/genres/:id` | public | – |
| POST | `/genres` | LIBRARIAN | `{ name, description? }` |
| PATCH | `/genres/:id` | LIBRARIAN | `{ name?, description? }` |
| DELETE | `/genres/:id` | LIBRARIAN | – |

## Books

| Method | Route | Access | Notes |
|---|---|---|---|
| GET | `/books?genreId=&search=&page=1&limit=10` | public | `search` matches title or author (case-insensitive). `limit` max 100 |
| GET | `/books/:id` | public | includes `genre` |
| POST | `/books` | LIBRARIAN | `{ title, author, totalCopies (≥1), genreId, isbn?, publishedYear? }` — 409 duplicate ISBN |
| PATCH | `/books/:id` | LIBRARIAN | any subset of the POST fields |
| DELETE | `/books/:id` | LIBRARIAN | – |

List response: `{ data: Book[], meta: { total, page, limit, totalPages } }`
`Book` = `{ id, title, author, isbn, publishedYear, totalCopies, genreId, genre: { id, name, description }, createdAt }`

## Reviews (advanced feature)

| Method | Route | Access | Notes |
|---|---|---|---|
| GET | `/books/:bookId/reviews` | public | `{ data: Review[], averageRating: number \| null, count }` |
| POST | `/books/:bookId/reviews` | logged in | `{ rating (1–5), comment? (≤500) }`. **403** unless the user has a BORROWED/RETURNED request for the book. Posting again updates the user's existing review |

`Review` = `{ id, bookId, userId, rating, comment, createdAt, user: { id, name } }`

## Borrow requests

Status lifecycle: `PENDING → APPROVED → BORROWED → RETURNED`, or `PENDING → REJECTED`.
Approving/borrowing sets `dueDate` = today + 14 days. Returning sets `returnedAt` and `fineAmount` (50 per started day late). **Fines are computed on the server only.**

| Method | Route | Access | Notes |
|---|---|---|---|
| POST | `/borrow-requests` | logged in | `{ bookId }` — one request per book. 409 if you already have an active request for it, or no copies are free. To submit a reading list, call once per book |
| GET | `/borrow-requests/mine` | logged in | your requests, newest first, with `book` |
| GET | `/borrow-requests` | LIBRARIAN | all requests with `book` and `user` |
| PATCH | `/borrow-requests/:id` | LIBRARIAN | `{ status }`. 400 for returned/rejected requests, for moving back to `PENDING`, or returning a request that was never approved |

`BorrowRequest` = `{ id, bookId, userId, status, requestedAt, dueDate, returnedAt, fineAmount, book }`

## Spaces and bookings

| Method | Route | Access | Notes |
|---|---|---|---|
| GET | `/spaces` | public | for the dropdown: `[{ id, name, capacity }]` |
| POST | `/spaces` | LIBRARIAN | `{ name, capacity }` |
| POST | `/bookings` | logged in | `{ spaceId, date, startTime, endTime }` — all ISO 8601 strings, e.g. `date: "2026-12-10"`, `startTime: "2026-12-10T09:00:00.000Z"`. 400 if end ≤ start, 404 unknown space, **409 if the slot overlaps a confirmed booking** |
| GET | `/bookings/mine` | logged in | your bookings with `space` |
| GET | `/bookings` | LIBRARIAN | all bookings with `space` and `user` |

⚠️ `startTime`/`endTime` are **full ISO date-times**, not `"09:00"`. In the form, combine the date input and the time inputs into one ISO string.
`Booking` = `{ id, spaceId, userId, date, startTime, endTime, status, space }`

## Seeded accounts (after `npx prisma db seed`)

| Role | Email | Password |
|---|---|---|
| LIBRARIAN | `librarian@library.test` | value of `SEED_LIBRARIAN_PASSWORD` in `api/.env` (share privately) |
| PATRON | `patron@library.test` | `Patron12345!` (or `SEED_PATRON_PASSWORD`) |
