import { Router } from "express";

import { requireAuth } from "../middleware/auth.js";
import { getNotifications } from "../services/notification-service.js";

const router = Router();

router.get("/", requireAuth, (request, response) => {
  response.json(getNotifications(request.auth!.userId));
});

export default router;
