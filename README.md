<p align="center">
  <img src="assets/xforge-hero-animated.svg" alt="XForge — Build beyond boundaries." width="100%" />
</p>

<p align="center">
  <strong>Tools. Technology. Community.</strong><br/>
  An independent, monochrome software ecosystem, developer platform, and unified community.
</p>

<p align="center">
  <a href="assets/README.md">Brand Showcase</a> ·
  <a href="brand/BRAND_GUIDELINES.md">Brand Guidelines</a> ·
  <a href="https://github.com/XForge-Labs/xforge-community/discussions">Community Hub</a> ·
  <a href="DEPENDENCIES.md">Dependencies &amp; Setup</a>
</p>

---

## Ecosystem Architecture

XForge is built as a modular, multi-game, general-purpose technology ecosystem with one unified identity (`XForge ID`) and a strict light-first monochrome design system (`#000000` · `#1D1D1F` · `#424245` · `#86868B` · `#F5F5F7` · `#FFFFFF`).

| Product | Role | Icon |
| :--- | :--- | :---: |
| **XForge Basic** | Free software utilities & local diagnostics | <img src="assets/products/xforge-basic.svg" width="28" /> |
| **XForge Pro** | Advanced customization & signed plugins | <img src="assets/products/xforge-pro.svg" width="28" /> |
| **XForge AI** | Analytical insights & workflow assistance | <img src="assets/products/xforge-ai.svg" width="28" /> |
| **XForge Studio** | Visual configuration editor & dry-run simulator | <img src="assets/products/xforge-studio.svg" width="28" /> |
| **XForge Hub** | Unified community forums, feed & moderation | <img src="assets/products/xforge-hub.svg" width="28" /> |
| **XForge Cloud** | Central 18-section user dashboard & sync | <img src="assets/products/xforge-cloud.svg" width="28" /> |
| **XForge Market** | Scanned templates, themes & extensions | <img src="assets/products/xforge-market.svg" width="28" /> |
| **XForge SDK** | Developer APIs, scoped tokens & webhooks | <img src="assets/products/xforge-sdk.svg" width="28" /> |
| **XForge ID** | Unified auth (Passkeys, 2FA, OAuth, sessions) | <img src="assets/products/xforge-id.svg" width="28" /> |
| **XForge Labs** | Opt-in experimental research & beta flags | <img src="assets/products/xforge-labs.svg" width="28" /> |
| **XForge Support** | Help center, tickets & publisher intake | <img src="assets/products/xforge-support.svg" width="28" /> |
| **XForge Status** | Service availability & incident tracking | <img src="assets/products/xforge-status.svg" width="28" /> |

---

## Monorepo Structure

```text
XForge/
├── apps/
│   ├── web/           # Official Next.js 15 App Router website, /cloud & /admin (64 static routes)
│   ├── api/           # NestJS + Prisma backend (XForge ID, Consent, Hub, Market, Admin RBAC)
│   └── discord-bot/   # discord.js v14 community bot (11 categories, 9 roles, slash commands)
├── assets/            # GitHub showcase logos, banners, animated hero & product icons
├── brand/             # Editable SVG masters, PNG/WebP/ICO/PDF exports & design tokens
├── docs/              # CI workflow template (ci.workflow.yml)
├── scripts/           # Reproducible SVG & multi-format asset build scripts
├── docker-compose.yml # PostgreSQL 16, Redis 7 & MinIO S3-compatible storage
├── .env.example       # Environment variable template (no committed secrets)
└── DEPENDENCIES.md    # External credentials, runtime services & legal review gates
```

---

## Local Development

```bash
# 1. Website (Next.js)
cd apps/web && npm install && npm run dev

# 2. Backend Services & API (NestJS + Prisma)
docker compose up -d
cd apps/api && npm install && npx prisma migrate dev && npm run dev

# 3. Discord Bot (requires DISCORD_BOT_TOKEN in .env)
cd apps/discord-bot && npm install && npm run build
```

---

## Independence & Legal Notice

XForge is an independent software and community platform. It is not affiliated with, endorsed by, sponsored by, or officially associated with any third-party game publisher or developer unless expressly stated. All 25 legal documents under `apps/web/src/data/legal.ts` are **drafts requiring qualified legal review** before commercial publication.
