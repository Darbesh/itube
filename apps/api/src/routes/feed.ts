import { Router } from "express";

import { buildRecommendationFeed } from "../services/recommendation-service.js";

const router = Router();

router.get("/home", (request, response) => {
  const userId = String(request.query.userId ?? "u_1");
  response.json(buildRecommendationFeed(userId, "video"));
});

router.get("/shorts", (request, response) => {
  const userId = String(request.query.userId ?? "u_1");
  response.json(buildRecommendationFeed(userId, "short"));
});

export default router;
