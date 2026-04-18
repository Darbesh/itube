import { Router } from "express";

import { requireAuth } from "../middleware/auth.js";
import { getProfile, subscribeToCreator } from "../services/user-service.js";

const router = Router();

router.get("/:handle", (request, response) => {
  try {
    response.json(getProfile(request.params.handle));
  } catch (error) {
    response.status(404).json({ error: error instanceof Error ? error.message : "Profile not found" });
  }
});

router.post("/:creatorId/subscribe", requireAuth, (request, response) => {
  try {
    response.json(subscribeToCreator(request.auth!.userId, String(request.params.creatorId)));
  } catch (error) {
    response.status(400).json({ error: error instanceof Error ? error.message : "Subscribe failed" });
  }
});

export default router;
