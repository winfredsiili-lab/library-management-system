# Library Management System

> A web app that makes books and study space easy to find and fairly shared — built as a capstone for **UN SDG 4: Quality Education**.

**Live app:** https://library-management-system-gyv5ak6fo-win-818b.vercel.app · **Live API:** https://library-management-system-sdr6.onrender.com · **Demo video:** _TODO_

## The problem we solve

Learning depends on two things many people can't count on: **getting hold of the right book** and **having a quiet place to study**. In a community library these are shared, limited resources, and they are often managed by hand: patrons can't tell what is available, requests get lost, late returns are handled inconsistently, and study rooms get double-booked. The people who lose out most are the learners with no books, internet or quiet space at home.

This system replaces that guesswork with a clear, fair process: anyone can see what the library has, requests are tracked from request to return, the same fine rule applies to everyone, and a study room can only ever be held by one group at a time.

## Why this project (SDG alignment)

**SDG 4 – Quality Education** aims for inclusive and equitable quality education and lifelong learning for all. Access to books and a quiet place to study is a real barrier for many learners. This system helps a community library:

- **Open its catalog to everyone**: anyone can search and browse books by title, author or genre without an account.
- **Share limited resources fairly**: borrow requests are tracked end to end, late fines are calculated consistently on the server, and study spaces cannot be double-booked.
- **Free up librarians**: admins manage books, requests and bookings from one place instead of paper logs.
- **Build a reading community**: patrons rate and review books they have borrowed, helping others choose what to read (supports lifelong learning and literacy).

_TODO (team): add one or two real-world sentences, e.g. which kind of library this is for._

## Features

**Patrons**
- Browse the catalog, search by title/author (debounced), filter by genre, paginate
- Reading list that persists across refreshes
- Register / log in (JWT)
- Submit borrow requests from the reading list and track their status and fines
- Book a study space for a date and time range (conflicts are rejected)
- Rate and review books they have borrowed ⭐ _(advanced feature)_

**Librarians (admin)**
- Create, edit and delete books and genres
- Approve, reject, mark borrowed, and mark returned (late fines computed automatically)
- View all study space bookings

## Tech stack

| Layer | Tools |
|---|---|
| API | NestJS 11, TypeScript, Prisma 6, PostgreSQL, Passport JWT, bcrypt, class-validator, @nestjs/throttler |
| Client | React, Vite, React Router, Context API + `useReducer`, Tailwind CSS |
| Testing | Jest (unit), Supertest (e2e) |
| Hosting | Render (API), Neon (PostgreSQL), Vercel (client) |

## Screenshots

_TODO: add after Day 5 — home/search, book detail with reviews, reading list, borrow tracking, space booking (with conflict message), admin pages, mobile view._

## Try the live app

1. Open the live app link above.
2. The API runs on a free server that sleeps when idle, so the **first load can take up to a minute**. Wait, then refresh once.
3. Browse and search books without an account, or register a new patron account.
4. To try the patron features with a ready-made account, log in with `patron@library.test` / `Patron12345!`.
5. To see the librarian features, log in with `librarian@library.test` (ask the team for the password).

## Setup (local)

Prerequisites: Node 20+, a PostgreSQL database (local or hosted).

```bash
git clone <repo-url> && cd library-management-system

# API
cd api
cp .env.example .env        # fill in DATABASE_URL, JWT_SECRET, SEED_LIBRARIAN_PASSWORD, and CLIENT_URL=http://localhost:5173
npm install                 # also runs `prisma generate`
npx prisma migrate dev      # creates tables
npx prisma db seed          # genres, books, spaces, demo users
npm run start:dev           # http://localhost:3000

# Client (in another terminal)
cd client
cp .env.example .env        # VITE_API_URL=http://localhost:3000
npm install
npm run dev
```

Generate a JWT secret: `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`

Demo accounts (after seeding): `librarian@library.test` (password = your `SEED_LIBRARIAN_PASSWORD`) and `patron@library.test` / `Patron12345!`.

## Fines and loans

The loan period is 14 days. A book returned late is charged a fine of 50 KES for every started day late, calculated on the server.

## API documentation

See [`docs/API_CONTRACT.md`](docs/API_CONTRACT.md) and import [`docs/postman_collection.json`](docs/postman_collection.json) into Postman.

## Testing

```bash
cd api
npm test            # unit tests (mocked Prisma)
npm run test:e2e    # e2e: role checks, validation, booking conflicts
npm run test:cov    # coverage report
```

The riskiest logic is covered: role checks (`RolesGuard`), booking conflict detection, fine calculation, borrow-status transitions, and review eligibility.

## Schema decisions

- **Book references Genre via `genreId`** instead of embedding the genre inside each book. A genre is stored once, so renaming it updates every book, the catalog can filter by genre efficiently, and there is no duplicated text to drift out of sync. The foreign key also lets the database reject a book with a non-existent genre.
- **Enums for `Role`, `BorrowStatus`, `BookingStatus`** make invalid states impossible at both the database and TypeScript level.
- **`Review` has `@@unique([bookId, userId])`** so a user has at most one review per book.
- **Fines are computed on the backend** (`calculateFine`) so clients cannot tamper with them.
- _TODO (team): one sentence on what felt different modelling relations in Prisma vs. a document database._

## Project structure

```
api/        NestJS backend (auth, books, genres, borrow-requests, bookings, spaces, reviews, users)
client/     React frontend
docs/       API contract, Postman collection, decisions log
```

## Team

See [`CONTRIBUTIONS.md`](CONTRIBUTIONS.md). Deployment notes: [`DEPLOYMENT.md`](DEPLOYMENT.md).
