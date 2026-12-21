# External Dependencies, Blockers & Production Checklist

This document lists every external dependency or authorization required to move XForge from local verified builds to live production.

## 1. Local Infrastructure (Not Installed on Current Windows Host)
- **Docker / PostgreSQL 16 / Redis 7 / MinIO S3:** Defined in `docker-compose.yml`. Run `docker compose up -d` then `npx prisma migrate dev` inside `apps/api/` once Docker is available.

## 2. Owner-Provided Credentials & Authorizations
- **Discord Community (`apps/discord-bot`):** Set `DISCORD_BOT_TOKEN` and `DISCORD_INVITE_URL` once your Discord server and bot application are created.
- **OAuth Providers (`XForge ID`):** Register OAuth client IDs/secrets for Google, GitHub, and Discord in `.env`.
- **Payments & Hosting:** Connect Stripe (for `XForge Pro` / `Studio` billing) and Vercel / cloud hosting when ready to enable live billing or public deployment.
- **Custom Domain:** Register and configure DNS for your chosen domain (`xforge.dev` or equivalent).

## 3. Legal & Security Gate (Before Commercial Launch)
- **Qualified Legal Review:** All 25 documents in `apps/web/src/data/legal.ts` and `/legal` are marked as drafts and require qualified legal counsel review prior to commercial publication.
- **Secrets & Backups:** Generate unique 64+ character `JWT_ACCESS_SECRET` / `JWT_REFRESH_SECRET` values and configure automated PostgreSQL backups.
