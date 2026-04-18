import type { Redis } from "ioredis";

interface RecommendationJob {
  userId: string;
  candidates: Array<{
    videoId: string;
    watchTime: number;
    ctr: number;
    engagement: number;
    freshness: number;
    skipRate?: number;
    rewatchRate?: number;
  }>;
}

const baseScore = (candidate: RecommendationJob["candidates"][number]) =>
  candidate.watchTime * 0.4 +
  candidate.ctr * 0.2 +
  candidate.engagement * 0.3 +
  candidate.freshness * 0.1;

export async function refreshRecommendationCache(redis: Redis, payload: RecommendationJob) {
  const key = `recommendations:${payload.userId}`;

  await redis.del(key);

  for (const candidate of payload.candidates) {
    const score =
      baseScore(candidate) + (candidate.rewatchRate ?? 0) * 0.2 - (candidate.skipRate ?? 0) * 0.25;

    await redis.zadd(key, score, candidate.videoId);
  }

  await redis.expire(key, 60 * 30);
}
