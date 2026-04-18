import { Router } from "express";
import { z } from "zod";

import { requireAuth } from "../middleware/auth.js";
import { createUploadPlan, getTrendingVideos, getVideoById } from "../services/video-service.js";

const router = Router();

router.get("/", (_request, response) => {
  response.json(getTrendingVideos());
});

router.get("/test", (_request, response) => {
  response.json({
    ok: true,
    route: "/api/videos/test"
  });
});

router.get("/trending/list", (_request, response) => {
  response.json(getTrendingVideos());
});

router.get("/:videoId", (request, response) => {
  const video = getVideoById(request.params.videoId);

  if (!video) {
    response.status(404).json({ error: "Video not found" });
    return;
  }

  response.json(video);
});

router.post("/upload", requireAuth, async (request, response) => {
  try {
    const input = z
      .object({
        title: z.string().min(3),
        description: z.string().min(10),
        tags: z
          .string()
          .transform((value) => value.split(",").map((tag) => tag.trim()).filter(Boolean)),
        kind: z.enum(["video", "short"]),
        filename: z.string().min(2),
        mimeType: z.string().min(3)
      })
      .parse(request.body);

    response.json(await createUploadPlan(request.auth!.userId, input));
  } catch (error) {
    response.status(400).json({ error: error instanceof Error ? error.message : "Upload failed" });
  }
});

export default router;
