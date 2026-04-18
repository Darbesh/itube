# iTube

An MVP-to-scale monorepo for a video streaming platform with YouTube-style long-form video and TikTok-style shorts.

## Workspace

```text
apps/
  api/        Express API, WebSockets, uploads, recommendations
  web/        Next.js + Tailwind web product
  mobile/     React Native app shell
  worker/     BullMQ background jobs for transcoding and ranking
packages/
  contracts/  Shared TypeScript models and mock data
docs/
  architecture.md
  api-endpoints.md
  database-schema.sql
  scaling.md
```

## Quick Start

1. Copy `.env.example` to `.env`.
2. Start infrastructure with `docker compose up -d`.
3. Install dependencies with `npm install`.
4. Run the web and backend apps:
   - `npm run dev:api`
   - `npm run dev:web`
   - `npm run dev:worker`
   - `npm run dev:mobile`

## What Is Included

- JWT auth + Google OAuth token verification hooks
- Video metadata model, upload pipeline hooks, HLS playback support
- Recommendation engine combining watch time, CTR, engagement, and freshness
- Shorts feed tuned for watch duration, skip rate, and rewatch behavior
- BullMQ worker skeleton for transcoding, moderation, and recommendation refresh
- Socket.IO notifications
- Creator analytics dashboard shell
- PostgreSQL schema and scale-out notes for S3/R2 + CDN delivery
