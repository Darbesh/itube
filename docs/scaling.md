# Scaling Notes

## Performance

- Store ranked feed candidates in Redis sorted sets keyed by `home`, `shorts`, and `subscriptions`.
- Cache hot video metadata and channel cards in Redis hashes.
- Push watch, click, and impression events through append-only queues rather than synchronous writes when traffic spikes.
- Precompute trending windows with rolling aggregates every few minutes.

## Streaming

- Transcode to a multi-bitrate HLS ladder.
- Store segments in S3 or Cloudflare R2.
- Serve manifests and `.ts` or `.m4s` segments through CloudFront or Cloudflare CDN.
- Keep upload and origin buckets private; expose only signed or CDN-fronted playback URLs.

## Search

- MVP: PostgreSQL full-text search using `tsvector`.
- Scale path: OpenSearch or Elasticsearch for typo tolerance, faceting, and semantic ranking.

## Realtime

- Socket.IO works for MVP.
- For horizontally scaled API nodes, back Socket.IO with Redis adapter.
- Move notification fanout to a dedicated service when activity volume grows.

## Ads

- Serve VAST tags from a dedicated ads service.
- Log impression, click, quartile, and completion events asynchronously.
- Reconcile creator payouts from finalized ad events, not raw player pings.

## Moderation

- Start with synchronous keyword or metadata screening at upload time.
- Add async multimodal moderation for video frames, audio transcripts, and OCR text.
- Route flagged content into a human review queue with immutable audit logs.
