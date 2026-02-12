# KodNest Careers Monorepo (Scaffold)

This repository is a local-first, modular monolith for KodNest Careers, with a web app, worker processes, shared packages, and local Docker infrastructure.

## Stack (planned)

- Web app in `apps/web` (Next.js, TypeScript)
- Worker in `apps/worker` (Node.js, TypeScript)
- Shared packages in `packages/*` (db, modules, ai-gateway, events, shared, config)
- Local infra via Docker Compose (Postgres, Redis, Mailpit)

## Getting started (local)

1. Install pnpm:
   - See `https://pnpm.io/installation`
2. Install dependencies (once packages are defined):
   - `pnpm install`
3. Start local infra:
   - `docker compose -f docker-compose.local.yml up -d`
4. Run apps (to be wired later):
   - `pnpm dev`

## Structure

- `apps/web` - Web application
- `apps/worker` - Background workers and schedulers
- `packages/db` - Database client and repositories (Prisma)
- `packages/modules` - Domain modules (auth, job tracker, readiness, resume, notifications, analytics)
- `packages/ai-gateway` - AI provider routing and prompt handling
- `packages/events` - Event types and outbox mechanics
- `packages/shared` - Shared types, errors, logger, utils
- `packages/config` - Configuration helpers (env, feature flags, security)
- `infra` - Docker and scripts for local infra
- `docs` - PRD, architecture, runbooks, and testing docs
- `assets` - Brand and fonts
- `scripts` - Project level helper scripts

This is a scaffold only. Business logic and full implementation will be added later.

