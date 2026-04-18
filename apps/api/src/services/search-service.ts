import { mockStore } from "../store/mock-store.js";

export const searchEverything = (query: string) => {
  const normalized = query.toLowerCase();

  return {
    videos: mockStore.videos.filter(
      (video) =>
        video.title.toLowerCase().includes(normalized) ||
        video.description.toLowerCase().includes(normalized) ||
        video.tags.some((tag) => tag.toLowerCase().includes(normalized))
    ),
    channels: mockStore.users.filter(
      (user) =>
        user.name.toLowerCase().includes(normalized) ||
        user.handle.toLowerCase().includes(normalized) ||
        user.bio.toLowerCase().includes(normalized)
    ),
    trendingTags: [...new Set(mockStore.videos.flatMap((video) => video.tags))].slice(0, 5)
  };
};
