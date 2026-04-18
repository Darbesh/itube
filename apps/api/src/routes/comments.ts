import { Router } from "express";
import { z } from "zod";

import { requireAuth } from "../middleware/auth.js";
import { addComment, listComments } from "../services/comment-service.js";

const router = Router();

router.get("/:videoId", (request, response) => {
  response.json(listComments(request.params.videoId));
});

router.post("/:videoId", requireAuth, (request, response) => {
  try {
    const input = z
      .object({
        message: z.string().min(1).max(500)
      })
      .parse(request.body);

    response.json(addComment(String(request.params.videoId), request.auth!.userId, input.message));
  } catch (error) {
    response.status(400).json({ error: error instanceof Error ? error.message : "Comment failed" });
  }
});

export default router;
