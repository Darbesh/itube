import { Router } from "express";
import { z } from "zod";

import { requireAuth } from "../middleware/auth.js";
import { registerInteraction } from "../services/interaction-service.js";

const router = Router();

router.post("/:videoId", requireAuth, (request, response) => {
  try {
    const input = z
      .object({
        action: z.enum(["like", "share"])
      })
      .parse(request.body);

    response.json(registerInteraction(String(request.params.videoId), input.action));
  } catch (error) {
    response
      .status(400)
      .json({ error: error instanceof Error ? error.message : "Interaction failed" });
  }
});

export default router;
