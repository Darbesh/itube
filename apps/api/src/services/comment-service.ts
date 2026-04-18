import { v4 as uuid } from "uuid";

import { mockStore } from "../store/mock-store.js";

export const listComments = (videoId: string) =>
  mockStore.comments.filter((comment) => comment.videoId === videoId);

export const addComment = (videoId: string, userId: string, message: string) => {
  const user = mockStore.users.find((entry) => entry.id === userId) ?? mockStore.users[0];
  const video = mockStore.videos.find((entry) => entry.id === videoId);

  if (!video) {
    throw new Error("Video not found");
  }

  const comment = {
    id: uuid(),
    videoId,
    user: {
      id: user.id,
      handle: user.handle,
      name: user.name,
      avatarUrl: user.avatarUrl
    },
    message,
    likes: 0,
    createdAt: new Date().toISOString()
  };

  mockStore.comments.unshift(comment);
  video.stats.comments += 1;

  return comment;
};
