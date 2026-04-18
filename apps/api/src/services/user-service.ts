import { v4 as uuid } from "uuid";

import { mockStore } from "../store/mock-store.js";

export const getProfile = (handle: string) => {
  const user = mockStore.users.find((entry) => entry.handle === handle);

  if (!user) {
    throw new Error("Profile not found");
  }

  const videos = mockStore.videos.filter((video) => video.creator.handle === handle);

  return {
    user,
    videos,
    isSubscribed: mockStore.subscriptions.has(`u_1:${user.id}`)
  };
};

export const subscribeToCreator = (viewerId: string, creatorId: string) => {
  const creator = mockStore.users.find((entry) => entry.id === creatorId);

  if (!creator) {
    throw new Error("Creator not found");
  }

  mockStore.subscriptions.add(`${viewerId}:${creatorId}`);
  creator.subscribers += 1;

  mockStore.notifications.unshift({
    id: uuid(),
    userId: creatorId,
    type: "new_subscriber",
    title: "New subscriber",
    body: "Your channel gained a new subscriber.",
    createdAt: new Date().toISOString(),
    read: false
  });

  return { success: true, subscribers: creator.subscribers };
};
