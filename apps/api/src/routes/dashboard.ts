import { Router } from "express";

import { requireAuth } from "../middleware/auth.js";
import { getCreatorDashboard } from "../services/dashboard-service.js";

const router = Router();

router.get("/creator", requireAuth, (request, response) => {
  response.json(getCreatorDashboard(request.auth!.userId));
});

export default router;
