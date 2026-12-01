# YAMOH production-readiness audit

## Audit status

Initial repository review started on 2026-12-01. The frontend is available locally.
The backend was inspected read-only from `Mystral-hub/yamoh-backend` at commit
`dcc1b793fe8bdd8d5207804657898c18f0e078ee`. The current public Swagger and
published backend decision/endpoint documents were consulted. `GET /api/health`
returned a JSON `status: ok` once; no database, deployment configuration, or
private API flow was available for runtime verification.

The prioritized handoff checklist is in
[audit-production-handoff-fr.md](./audit-production-handoff-fr.md), and the
confirmed/missing API map is in
[frontend-backend-integration-audit.md](./frontend-backend-integration-audit.md).

## Confirmed findings

### Frontend

- React, TypeScript, Vite, React Router, Tailwind CSS, and an API client are in
  place. The production build is available through `npm run build`.
- Member and administration routes were not guarded in `main`. The branch
  `chore/production-readiness-audit` adds a frontend route guard requiring a
  locally stored session for member routes and an admin role for admin screens.
  These checks improve navigation UX only; the backend must remain authoritative
  for authentication and authorization.
- Login, signup, refresh, logout, and the current-profile GET/PATCH calls use
  the backend contract. The profile page is connected to `/profiles/me`.
- Discovery, connections, messaging, notifications, settings, onboarding
  preferences, and administration screens contain local or illustrative state;
  they are not demonstrated as persisted backend features.
- The frontend stores access and refresh tokens in `localStorage`. This remains
  a security limitation until a backend-supported HttpOnly cookie/session
  design is evaluated end-to-end.
- `public/sw.js` caches same-origin successful GET responses generically. If
  private API routes are ever served from the frontend origin, this strategy
  needs an explicit exclusion before production use.
- Vitest was installed and focused tests existed, but there was no npm test
  script. `npm test` and `npm run test:watch` are now available.
- The source currently does not import Axios, TanStack Query, Zustand,
  React Hook Form, or Zod; decide whether to adopt or remove these declared
  dependencies in a dedicated dependency review.
- The API URL falls back to `http://localhost:3000/api`; deployments must set
  `VITE_API_BASE_URL` explicitly.
- `npm audit` reported zero known vulnerabilities for the current frontend
  dependency lockfile on the audit date; this does not establish runtime
  security or cover backend dependencies.

### Backend (read-only repository review)

- Implemented, database-backed routes confirmed in source: auth signup/login/
  refresh/logout/current-user; profile self-read/update; user self-read/update;
  and health.
- The published decision document defines MVP needs for preferences, matching,
  likes, connections, messaging, notifications, blocking, reporting and photos.
  Matching, connections, messaging and moderation modules currently contain
  empty NestJS module declarations; the current OpenAPI exposes no corresponding
  business endpoints.
- The Prisma schema uses PostgreSQL and currently models users, refresh
  sessions, profiles, and locations. This does not yet support the advertised
  discovery, messaging, notifications, or moderation workflows.
- Auth uses Argon2 password hashing and hashed, rotating refresh tokens.
  `JWT_SECRET` is optional in config validation and the JWT module has a
  development fallback secret; production startup must be checked and guarded
  against that fallback before the backend can be considered production-ready.
- The health endpoint reports process status only; it does not verify database
  availability.
- Backend unit and e2e test files exist, but the inspected e2e suite overrides
  Prisma and service providers with in-memory test doubles; it does not verify
  PostgreSQL persistence.
- Backend tests and deployment behavior were not executed because this
  workspace contains only the frontend repository.

## Implemented in this audit step

- Added session and admin route guards for the frontend, with focused tests.
- Added npm test scripts for the existing Vitest suite.

## Not yet verified

- Runtime behavior of private backend endpoints, PostgreSQL connectivity and
  migrations. A single health request returned `status: ok`, but the health
  implementation does not check the database.
- Backend security controls in a running deployment, rate limiting, headers,
  CORS configuration, backups, and restore procedure.
- End-to-end user journeys against a disposable test backend.
- Production PWA behavior, accessibility coverage, and deploy pipeline.

## Validation completed for this step

- `npm test`: 14 tests passed, including route/session guard cases.
- `npm run build`: TypeScript check and Vite production build passed.
- `npm audit`: zero known vulnerabilities reported.

## Readiness

**Not ready for production.** Core auth and own-profile endpoints exist, but
the primary marketplace workflows are still illustrative, frontend tokens are
stored in localStorage, and backend production configuration and database
operations have not been verified.
