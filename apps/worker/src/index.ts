import { Queue, Worker } from "bullmq";

import { connection } from "./lib/redis.js";
import { runModerationCheck } from "./jobs/moderation.js";
import { refreshRecommendationCache } from "./jobs/recommendation-refresh.js";
import { processVideoJob } from "./jobs/video-processing.js";

export const queues = {
  video: new Queue("video:process", { connection }),
  recommendation: new Queue("recommendation:refresh", { connection }),
  moderation: new Queue("moderation:scan", { connection })
};

new Worker(
  "video:process",
  async (job) => {
    await processVideoJob(job.data);
  },
  { connection }
);

new Worker(
  "recommendation:refresh",
  async (job) => {
    await refreshRecommendationCache(connection, job.data);
  },
  { connection }
);

new Worker(
  "moderation:scan",
  async (job) => {
    await runModerationCheck(job.data);
  },
  { connection }
);

console.log("[worker] BullMQ workers are listening");
