import {
  mockComments,
  mockUsers,
  mockVideos,
  type Comment,
  type Notification,
  type RecommendationSignal,
  type User,
  type Video,
  type WatchEvent
} from "@itube/contracts";

export interface MockStore {
  users: User[];
  videos: Video[];
  comments: Comment[];
  notifications: Notification[];
  subscriptions: Set<string>;
  demoCredentials: Map<string, string>;
  watchEvents: WatchEvent[];
  recommendationSignals: RecommendationSignal[];
}

export const mockStore: MockStore = {
  users: [...mockUsers],
  videos: [...mockVideos],
  comments: [...mockComments],
  notifications: [
    {
      id: "n_1",
      userId: "u_1",
      type: "new_subscriber",
      title: "You have a new subscriber",
      body: "Street Frames subscribed to your channel.",
      createdAt: "2026-04-10T11:00:00.000Z",
      read: false
    }
  ],
  subscriptions: new Set(["u_2:u_1"]),
  demoCredentials: new Map([
    ["aarya@example.com", "password123!"],
    ["frames@example.com", "password123!"]
  ]),
  watchEvents: [
    {
      userId: "u_1",
      videoId: "v_2",
      watchDuration: 15,
      completed: true,
      skipped: false,
      replayed: true,
      createdAt: "2026-04-09T09:00:00.000Z"
    }
  ],
  recommendationSignals: [
    {
      userId: "u_1",
      videoId: "v_1",
      watchTime: 0.78,
      ctr: 0.18,
      engagement: 0.85,
      freshness: 0.8,
      collaborativeBoost: 0.72,
      contentSimilarity: 0.92
    },
    {
      userId: "u_1",
      videoId: "v_2",
      watchTime: 0.95,
      ctr: 0.42,
      engagement: 0.91,
      freshness: 0.9,
      skipRate: 0.05,
      rewatchRate: 0.48,
      collaborativeBoost: 0.64,
      contentSimilarity: 0.81
    },
    {
      userId: "u_1",
      videoId: "v_3",
      watchTime: 0.86,
      ctr: 0.36,
      engagement: 0.8,
      freshness: 0.88,
      skipRate: 0.09,
      rewatchRate: 0.31,
      collaborativeBoost: 0.6,
      contentSimilarity: 0.85
    }
  ]
};
