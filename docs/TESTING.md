# Testing and Quality Assurance

## 1. Introduction

This document describes the testing procedures used to verify the functionality, reliability, security, and quality of the Library Management System.

Testing focuses on the backend API, frontend application, authentication, authorization, borrowing processes, fine calculations, study-space bookings, and book reviews.

## 2. Testing Tools

The project uses the following testing tools:

- **Jest:** Backend unit testing.
- **Supertest:** HTTP and end-to-end API testing.
- **NestJS Testing Utilities:** Testing backend modules and services.
- **npm:** Running tests, linting, and production builds.
- **Postman:** Manual API endpoint testing.

## 3. Available Testing Commands

Run backend commands from the `api/` directory:

```bash
npm test
npm run test:e2e
npm run test:cov
npm run lint
npm run build
```

Run frontend commands from the `client/` directory:

```bash
npm run build
npm run dev
```

## 4. Backend Test Coverage

Backend unit tests cover:

- Application controller behaviour.
- Librarian role guards.
- Book service operations.
- Review service operations.
- Fine calculation.
- Borrow-request status transitions.
- Study-space booking conflict logic.

The critical-flow tests examine HTTP behaviour through the NestJS application stack with Prisma mocked.

They cover:

- Unauthenticated access and incorrect user roles.
- Rejection of unknown request fields.
- Study-space booking conflicts.
- Successful booking of available spaces.
- Invalid booking time ranges.

The end-to-end test suite replaces `PrismaService` with a Jest mock and does not require a live database.

## 5. Frontend Testing

The frontend should be checked for:

- Successful application startup.
- Correct communication with the backend API.
- Navigation between application pages.
- Registration and login interfaces.
- Patron and librarian access restrictions.
- Responsive behaviour on desktop and mobile screens.
- Successful production build.

## 6. Manual Functional Testing

The following scenarios should be verified on a local or deployed instance:

1. The API root endpoint (`GET /`) responds successfully.
2. The books endpoint (`GET /books`) returns catalogue information.
3. A patron can register and log in.
4. A patron can browse books and submit a borrowing request.
5. A librarian can approve, mark borrowed, and mark returned.
6. A late book return calculates the correct fine on the server.
7. A patron can review an eligible borrowed or returned book.
8. The system rejects overlapping confirmed study-space bookings.
9. A patron attempting to access a librarian-only endpoint receives a `403 Forbidden` response.
10. Refreshing a client route such as `/books/1` works on the deployed application.

## 7. Quality Assurance Before Committing

Before submitting a code change, developers should:

1. Run the relevant backend tests.
2. Run the end-to-end tests.
3. Run linting and review any automatic changes.
4. Build the backend.
5. Build the frontend.
6. Fix identified errors before creating a pull request.
7. Review the final changes before merging.

Recommended commands from the repository root:

```bash
cd api
npm test
npm run test:e2e
npm run test:cov
npm run lint
npm run build

cd ../client
npm run build
```

## 8. When Tests Should Be Added or Updated

Tests should be added or updated whenever changes affect:

- Authentication and authorization.
- Borrow-request status transitions.
- Fine and date calculations.
- Study-space booking conflicts.
- DTO validation.
- Prisma transactions and book copy counts.
- New public API endpoints.
- Review eligibility and rating restrictions.

## 9. Test Results and Reporting

Test results should be recorded after execution.

The team should document:

- Tests executed.
- Number of tests passed or failed.
- Identified defects.
- Corrective actions taken.
- Outstanding issues.

**Important:** Test coverage and successful test execution are different. A test being present in the repository does not automatically mean it has passed.

Only record tests as passed after verifying their actual execution results.

## 10. Conclusion

Testing and quality assurance help ensure that the Library Management System operates reliably, protects user access, manages library resources fairly, and provides a consistent experience for patrons and librarians.