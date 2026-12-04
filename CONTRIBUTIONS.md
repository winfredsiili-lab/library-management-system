# Contributions

One entry per team member. Be specific and honest — this is compared with the commit history and peer evaluations.
Link PR numbers (e.g. `#12`) wherever possible.

## Winfred Siili— Backend Lead (GitHub:https://github.com/winfredsiili-lab)

- **Built:**
  - Backend foundation(NestJS, Prisma, PostgreSQL): schema, migrations and seed data; register and login with bcrypt and JWT; role-based access (patron and librarian); genres and books CRUD with search, genre filter and pagination; users.
  - Integrated and verified the capstone additions: borrow requests with the status lifecycle (PENDING, APPROVED, BORROWED, RETURNED, REJECTED) and server-side fine calculator (50 KES per started day late, 14-day loan); study space booking with overlap conflict check; reviews and star ratings (the advanced feature); borrow rules (no duplicate active request, no borrowing when all copies are out, no reopening returned or rejected requests); CORS via `CLIENT_URL`; `GET /spaces`, `/borrow-requests/mine`, `/bookings/mine`.
  - Fixed the CORS handling so an empty `CLIENT_URL` no longer blocks every origin.
- **Tests written:** Ran the unit and e2e suites (role guard, booking conflicts, fine calculation, borrow rules, reviews) and `test:cov`. _TODO: add the pass/fail result, coverage number, and any test you added or fixed yourself._
- **Deployment/docs:**
  - Created the production Neon database, deployed the API on Render (`https://library-management-system-sdr6.onrender.com`), applied migrations and seeded production.
  - Connected the Vercel client to the API (`VITE_API_URL`) and the API to the client (`CLIENT_URL`).
  - Maintained `docs/API_CONTRACT.md` and the Postman collection (35 requests covering every endpoint); wrote the API sections of `DEPLOYMENT.md`, plus `DECISIONS.md` entries and the live-URL sections of the README.
- **Key PRs:** #_TODO (e.g. CORS fix, build output fix, Postman collection, docs)_
- **Hardest problem and how I solved it:** The first Render deploy built successfully but crashed with `Cannot find module '.../dist/main'`. Compiling the project also included `prisma/seed.ts`, which changed the build's root folder, so the app was output to `dist/src/main.js` instead of `dist/main.js`. I confirmed it by listing the `dist` folder after a build, then added `prisma` to the exclude list in `api/tsconfig.build.json` so the output is `dist/main.js` and the Render start command works. Other problems I hit and fixed: an empty `JWT_SECRET` stopped the API from starting, an empty `CLIENT_URL` caused CORS errors, the Render service URL had a suffix I had to use, and the production database needed seeding. All are recorded in `DEPLOYMENT.md`.
- **AI use (what for, how I verified it):** I used Claude (Anthropic) to draft the capstone backend additions (reviews, borrow rules, booking conflict check, tests), the API contract and the project docs, and to help diagnose deployment errors. I verified it by running the build and tests, running the API locally against the website, checking the live endpoints in the browser, reading the Render logs, and testing each fix before committing. Everything was committed under my own account, and I can explain how the code I submitted works.

## <Junior @Rmiyen@live.com 2> — Frontend Lead (GitHub:)

- **Built:**
- **Tests written:**
- **Deployment/docs:**
- **Key PRs:** #
- **Hardest problem and how I solved it:**
- **AI use (what for, how I verified it):**

## <Benadatah Maina 3> — Team Lead / QA / Docs (GitHub: https://github.com/BeehAziel)

- **Built:**
  - Coordinated the team's project activities and monitored progress against the agreed deliverables.
  - Reviewed project requirements and checked that the implemented features aligned with the Library Management System objectives and SDG 4.
  - Supported quality assurance by reviewing documentation, identifying inconsistencies, and checking that project instructions were clear.

- **Tests written:**
  - Reviewed the documented testing procedures and critical application workflows.
  - Helped identify important scenarios for manual testing, including authentication, borrowing, fines, book reviews, and study-space booking.
  - _Add the exact tests you personally wrote or executed, together with verified results._

- **Deployment/docs:**
  - Maintained and reviewed project documentation, including the README, setup instructions, architecture, API contract, testing guide, troubleshooting guide, deployment guide, decisions log, and documentation index.
  - Reviewed deployment instructions for Neon, Render, and Vercel.
  - Documented project requirements, technical decisions, known issues, and their resolutions.
  - Prepared documentation for the final project report and demonstration.


- **Hardest problem and how I solved it:** Keeping the documentation consistent with the team's actual implementation and deployment. I addressed this by reviewing the technical documentation, comparing the recorded configuration and workflows, and identifying details that needed confirmation before final submission.

- **AI use (what for, how I verified it):** I used ChatGPT to help organise, review, and improve technical documentation and explain unfamiliar technical concepts. I checked the suggested content against the team's project decisions, implementation details, and deployment information before including it in the documentation.