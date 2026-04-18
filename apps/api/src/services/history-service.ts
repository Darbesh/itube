import { mockStore } from "../store/mock-store.js";

export const trackWatchEvent = (input: {
  userId: string;
  videoId: string;
  watchDuration: number;
  completed: boolean;
  skipped: boolean;
  replayed: boolean;
}) => {
  const event = {
    ...input,
    createdAt: new Date().toISOString()
  };

  mockStore.watchEvents.unshift(event);

  return event;
};

export const listWatchHistory = (userId: string) =>
  mockStore.watchEvents
    .filter((event) => event.userId === userId)
    .map((event) => ({
      ...event,
      video: mockStore.videos.find((video) => video.id === event.videoId)
    }))
    .filter((event) => Boolean(event.video));
