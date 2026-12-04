# Architecture

## System Overview

The project is a full-stack library system with separate web and API applications:

```mermaid
flowchart LR
    Browser[React client] -->|HTTPS / JSON| API[NestJS API]
    API -->|Prisma| DB[(PostgreSQL)]
    API -->|JWT validation| Auth[JWT strategy]
```

- `client/`: React 18, Vite, React Router, and Context-based state
- `api/`: NestJS, Prisma, PostgreSQL, Passport JWT, and class-validator DTOs
- Hosted database: Neon
- Hosted API: Render
- Hosted client: Vercel

## Backend Modules

| Module | Responsibility |
|---|---|
| Auth | Registration, login, password hashing, JWT issuance |
| Users | Profile lookup and librarian user management |
| Genres | Genre CRUD |
| Books | Catalog CRUD, filtering, search, and pagination |
| Reviews | Rating/comment CRUD and average-rating calculation |
| Borrow requests | Patron requests and librarian status transitions |
| Spaces | Study-space catalog and librarian management |
| Bookings | Patron reservations and librarian views/conflict prevention |
| Prisma | Database connection and repository access |

Request path:

```text
Controller -> DTO validation -> Service -> Prisma -> PostgreSQL
```

Global validation rejects unknown fields. Controllers enforce public, logged-in, or librarian access with JWT and role guards.

## Frontend Structure

The main React entry point defines the route tree and providers. `AuthContext` owns the current user and token. `ReadingListContext` owns the patron reading-list workflow.

- `pages/`: route-level screens
- `components/`: navigation, cards, search, feedback, and protected routing
- `context/`: shared authentication and reading-list state
- `api/client.js`: one HTTP client for JSON requests and bearer tokens
- `hooks/`: reusable data-fetch behavior

Protected routes redirect unauthenticated users or reject patrons from librarian-only screens.

## Data Model

Core entities:

- `User`: name, unique email, password hash, role, and activity relations
- `Genre`: unique name and optional description
- `Book`: title, author, optional ISBN/year, copy count, and genre
- `Review`: one rating and optional comment per user per book
- `BorrowRequest`: pending/approved/rejected/borrowed/returned lifecycle
- `Space`: name and capacity
- `Booking`: confirmed/cancelled interval linked to a space and user

Important rules are enforced by the API, not the UI:

- A patron can submit at most one active request per book.
- A book can be borrowed only while free copies remain.
- Approving or borrowing sets a 14-day due date.
- Returning calculates fine as 50 currency units per started late day.
- Returned and rejected borrow requests cannot be reopened.
- A booking conflicts when its interval overlaps another confirmed booking.
- A user can create one review per book, but only after borrowing or returning it.

## Authentication and Authorization

- Passwords are hashed with bcrypt.
- Login creates a JWT containing the user ID, email, and role.
- The client stores the token in local storage and adds it as `Authorization: Bearer <token>`.
- `PATRON` is the default role for public registration.
- `LIBRARIAN` accounts are seeded and use role guards for administrative routes.

## API Access

The API base URL comes from `VITE_API_URL` in the client and defaults to `http://localhost:3000`. The API uses strict DTO validation and NestJS HTTP error responses. See [API_CONTRACT.md](API_CONTRACT.md) for exact routes and payloads.
