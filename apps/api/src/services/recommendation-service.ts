import { mockStore } from "../store/mock-store.js";

import type { RecommendationResult, RecommendationSignal, Video } from "@itube/contracts";

const baseScore = (signal: RecommendationSignal) =>
  signal.watchTime * 0.4 +
  signal.ctr * 0.2 +
  signal.engagement * 0.3 +
  signal.freshness * 0.1;

const shortsAdjustment = (signal: RecommendationSignal) => {
  const rewatchBoost = (signal.rewatchRate ?? 0) * 0.2;
  const skipPenalty = (signal.skipRate ?? 0) * -0.25;

  return rewatchBoost + skipPenalty;
};

const explainReasons = (signal: RecommendationSignal) => {
  const reasons = [];

  if ((signal.watchTime ?? 0) > 0.8) reasons.push("high watch completion");
  if ((signal.engagement ?? 0) > 0.8) reasons.push("strong engagement");
  if ((signal.collaborativeBoost ?? 0) > 0.6) reasons.push("similar viewers liked this");
  if ((signal.contentSimilarity ?? 0) > 0.8) reasons.push("matches recent interests");
  if ((signal.rewatchRate ?? 0) > 0.3) reasons.push("rewatched by viewers");

  return reasons;
};

export const buildRecommendationFeed = (userId: string, kind?: Video["kind"]): RecommendationResult[] => {
  const signals = mockStore.recommendationSignals.filter((signal) => signal.userId === userId);

  return signals
    .map((signal) => {
      const video = mockStore.videos.find((entry) => entry.id === signal.videoId);

      if (!video) {
        return null;
      }

      if (kind && video.kind !== kind) {
        return null;
      }

      const score = baseScore(signal) + (video.kind === "short" ? shortsAdjustment(signal) : 0);

      return {
        video,
        score: Number(score.toFixed(4)),
        reasons: explainReasons(signal)
      };
    })
    .filter((entry): entry is RecommendationResult => Boolean(entry))
    .sort((a, b) => b.score - a.score);
};
