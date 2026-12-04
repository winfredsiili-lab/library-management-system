# Project Documentation

This directory documents the Library Management System implementation. The root [README](../README.md) is an overview and is intentionally not the source of setup or API detail.

## Guides

- [Development setup](SETUP.md) - prerequisites, environment variables, database setup, and local commands
- [Architecture](ARCHITECTURE.md) - system boundaries, module structure, data model, authentication, and request flows
- [Testing and quality](TESTING.md) - unit, end-to-end, coverage, lint, build, and manual verification
- [Troubleshooting](TROUBLESHOOTING.md) - common local and deployment failures
- [API contract](API_CONTRACT.md) - routes, payloads, roles, status codes, and seed accounts
- [Deployment](../DEPLOYMENT.md) - Neon, Render, Vercel, environment variables, and production checklist
- [Team decisions](DECISIONS.md) - dated implementation and hosting decisions
- [Contributions](../CONTRIBUTIONS.md) - team member deliverables and responsibilities

## Live Services

- Client: https://library-management-system-ashen-chi-77.vercel.app
- API: https://library-management-system-sdr6.onrender.com

## Documentation Rules

- Update the API contract and Postman collection whenever an endpoint changes.
- Record deployment failures and fixes in `DEPLOYMENT.md`.
- Record implementation decisions in `DECISIONS.md`.
- Never commit database credentials, JWT secrets, or seeded passwords.
