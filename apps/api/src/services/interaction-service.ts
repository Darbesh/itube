import { mockStore } from "../store/mock-store.js";

export const registerInteraction = (videoId: string, action: "like" | "share") => {
  const video = mockStore.videos.find((entry) => entry.id === videoId);

  if (!video) {
    throw new Error("Video not found");
  }

  if (action === "like") {
    video.stats.likes += 1;
  }

  if (action === "share") {
    video.stats.shares += 1;
  }

  return {
    videoId,
    likes: video.stats.likes,
    shares: video.stats.shares
  };
};
