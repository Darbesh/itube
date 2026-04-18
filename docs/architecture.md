# Architecture Overview

## MVP Shape

- `apps/web`: Next.js user-facing product for discovery, watch, shorts, auth, profile, dashboard, and upload.
- `apps/mobile`: Expo-based React Native shell for mobile discovery, shorts, and creator analytics.
- `apps/api`: Express API for auth, videos, feeds, comments, notifications, moderation, and ads.
- `apps/worker`: BullMQ workers for transcoding, ranking refresh, and moderation jobs.
- `packages/contracts`: Shared domain models and mock fixtures.

## Service Boundaries For Scale

1. `identity-service`
   Handles JWT, refresh tokens, OAuth, and account settings.
2. `media-service`
   Owns uploads, S3/R2 objects, FFmpeg orchestration, thumbnails, and HLS manifests.
3. `feed-service`
   Owns recommendations, Redis sorted sets, CTR/watch updates, and shorts ranking.
4. `engagement-service`
   Owns likes, comments, shares, watch history, subscriptions, and creator analytics.
5. `search-service`
   Starts with PostgreSQL full-text search and can graduate to Elasticsearch/OpenSearch.
6. `notification-service`
   Publishes realtime events over WebSockets and async notifications through queues.
7. `ads-service`
   Owns VAST tags, impression/click/completion measurement, payout joins, and reporting.
8. `moderation-service`
   Handles reports, AI scans, policy decisions, and escalation workflows.

## Recommendation Flow

1. Web and mobile clients stream interaction events: impression, click, watch duration, skip, replay, like, comment, share.
2. API stores raw events in PostgreSQL and emits queue jobs for feature recalculation.
3. Worker recomputes scores and updates Redis sorted sets per user and feed type.
4. Feed endpoints read directly from Redis for low-latency ranking, then hydrate metadata from PostgreSQL.
5. Batch jobs rebuild embeddings, collaborative clusters, and long-tail candidate pools offline.

## Upload / Streaming Flow

1. Client submits title, description, tags, type, and mime metadata.
2. API returns a signed S3/R2 upload URL.
3. Worker receives a `video:process` job.
4. FFmpeg generates HLS renditions and thumbnails.
5. Media metadata is written back to PostgreSQL.
6. CDN serves manifests and segments globally.

## Realtime Features

- Socket.IO broadcasts notification events into user-specific rooms.
- Redis Pub/Sub can replace direct instance-local emitters when multiple API pods are running.
- Feed invalidation can be triggered from BullMQ workers after fresh recommendation scores are written.
