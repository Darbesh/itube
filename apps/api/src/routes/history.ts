import { Router } from "express";
import { z } from "zod";

import { requireAuth } from "../middleware/auth.js";
import { listWatchHistory, trackWatchEvent } from "../services/history-service.js";

const router = Router();

router.get("/", requireAuth, (request, response) => {
  response.json(listWatchHistory(request.auth!.userId));
});

router.post("/watch", requireAuth, (request, response) => {
  const input = z
    .object({
      videoId: z.string(),
      watchDuration: z.number().nonnegative(),
      completed: z.boolean().default(false),
      skipped: z.boolean().default(false),
      replayed: z.boolean().default(false)
    })
    .parse(request.body);

  response.json(
    trackWatchEvent({
      userId: request.auth!.userId,
      ...input
    })
  );
});

export default router;
