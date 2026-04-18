import { Router } from "express";
import { z } from "zod";

import { evaluateUploadedVideo } from "../services/moderation-service.js";

const router = Router();

router.post("/scan", (request, response) => {
  const input = z
    .object({
      title: z.string(),
      description: z.string(),
      tags: z.array(z.string())
    })
    .parse(request.body);

  response.json(evaluateUploadedVideo(input));
});

export default router;
