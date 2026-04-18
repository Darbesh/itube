import cors from "cors";
import express from "express";
import helmet from "helmet";

import adsRoutes from "./routes/ads.js";
import authRoutes from "./routes/auth.js";
import commentRoutes from "./routes/comments.js";
import dashboardRoutes from "./routes/dashboard.js";
import feedRoutes from "./routes/feed.js";
import historyRoutes from "./routes/history.js";
import interactionRoutes from "./routes/interactions.js";
import moderationRoutes from "./routes/moderation.js";
import notificationRoutes from "./routes/notifications.js";
import searchRoutes from "./routes/search.js";
import userRoutes from "./routes/users.js";
import videoRoutes from "./routes/videos.js";

export const createApp = () => {
  const app = express();

  app.use(helmet());
  app.use(cors());
  app.use(express.json());

  app.get("/", (req, res) => {
  res.send("API is running 🚀");
});

  app.get("/health", (_request, response) => {
    response.json({ ok: true });
  });

  app.get("/api/health", (_request, response) => {
    response.json({ ok: true });
  });

  app.use("/api/auth", authRoutes);
  app.use("/api/users", userRoutes);
  app.use("/api/videos", videoRoutes);
  app.use("/api/feed", feedRoutes);
  app.use("/api/comments", commentRoutes);
  app.use("/api/dashboard", dashboardRoutes);
  app.use("/api/history", historyRoutes);
  app.use("/api/interactions", interactionRoutes);
  app.use("/api/search", searchRoutes);
  app.use("/api/notifications", notificationRoutes);
  app.use("/api/moderation", moderationRoutes);
  app.use("/api/ads", adsRoutes);

  return app;
};
