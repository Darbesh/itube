export type Visibility = "public" | "unlisted" | "private";
export type VideoKind = "video" | "short";
export type NotificationType =
  | "video_published"
  | "new_comment"
  | "new_subscriber"
  | "creator_payout"
  | "moderation_alert";

export interface User {
  id: string;
  handle: string;
  name: string;
  email: string;
  avatarUrl: string;
  bio: string;
  subscribers: number;
  following: number;
  verified: boolean;
}

export interface VideoStats {
  views: number;
  likes: number;
  comments: number;
  shares: number;
  averageWatchTime: number;
  ctr: number;
}

export interface VideoAsset {
  manifestUrl: string;
  thumbnailUrl: string;
  durationSeconds: number;
  playbackUrls: string[];
}

export interface Video {
  id: string;
  creatorId: string;
  creator: Pick<User, "id" | "handle" | "name" | "avatarUrl" | "verified">;
  kind: VideoKind;
  title: string;
  description: string;
  tags: string[];
  language: string;
  visibility: Visibility;
  assets: VideoAsset;
  stats: VideoStats;
  createdAt: string;
  publishedAt: string;
}

export interface Comment {
  id: string;
  videoId: string;
  user: Pick<User, "id" | "handle" | "name" | "avatarUrl">;
  message: string;
  likes: number;
  createdAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  body: string;
  createdAt: string;
  read: boolean;
}

export interface RecommendationSignal {
  userId: string;
  videoId: string;
  watchTime: number;
  ctr: number;
  engagement: number;
  freshness: number;
  skipRate?: number;
  rewatchRate?: number;
  contentSimilarity?: number;
  collaborativeBoost?: number;
}

export interface RecommendationResult {
  video: Video;
  score: number;
  reasons: string[];
}

export interface WatchEvent {
  userId: string;
  videoId: string;
  watchDuration: number;
  completed: boolean;
  skipped: boolean;
  replayed: boolean;
  createdAt: string;
}

export interface DashboardMetrics {
  totalViews: number;
  totalWatchHours: number;
  totalEarnings: number;
  subscriberGrowth: number;
  revenueByDay: Array<{ date: string; value: number }>;
  topVideos: Array<{
    id: string;
    title: string;
    views: number;
    watchTimeHours: number;
    revenue: number;
  }>;
}

export interface SearchResult {
  videos: Video[];
  channels: User[];
  trendingTags: string[];
}

export interface UploadRequest {
  title: string;
  description: string;
  tags: string[];
  kind: VideoKind;
  filename: string;
  mimeType: string;
}

export const mockUsers: User[] = [
  {
    id: "u_1",
    handle: "aarya.codes",
    name: "Aarya Deshmukh",
    email: "aarya@example.com",
    avatarUrl:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
    bio: "Building creator tools, AI workflows, and product breakdowns.",
    subscribers: 182300,
    following: 123,
    verified: true
  },
  {
    id: "u_2",
    handle: "streetframes",
    name: "Street Frames",
    email: "frames@example.com",
    avatarUrl:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    bio: "Visual essays, city stories, and slow cinema shorts.",
    subscribers: 89400,
    following: 77,
    verified: true
  }
];

export const mockVideos: Video[] = [
  {
    id: "v_1",
    creatorId: "u_1",
    creator: {
      id: "u_1",
      handle: "aarya.codes",
      name: "Aarya Deshmukh",
      avatarUrl:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
      verified: true
    },
    kind: "video",
    title: "How We Built a Creator Recommendation Engine",
    description:
      "A practical deep dive into watch-time weighted ranking, cold-start fixes, and realtime personalization.",
    tags: ["system-design", "recommendations", "backend"],
    language: "en",
    visibility: "public",
    assets: {
      manifestUrl: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8",
      thumbnailUrl:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
      durationSeconds: 1080,
      playbackUrls: ["https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8"]
    },
    stats: {
      views: 480231,
      likes: 31200,
      comments: 1820,
      shares: 4910,
      averageWatchTime: 692,
      ctr: 0.18
    },
    createdAt: "2026-04-01T10:00:00.000Z",
    publishedAt: "2026-04-02T10:00:00.000Z"
  },
  {
    id: "v_2",
    creatorId: "u_2",
    creator: {
      id: "u_2",
      handle: "streetframes",
      name: "Street Frames",
      avatarUrl:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      verified: true
    },
    kind: "short",
    title: "Mumbai In 15 Seconds",
    description: "A vertical short stitched from monsoon reflections and commuter rhythm.",
    tags: ["shorts", "cinematic", "mumbai"],
    language: "en",
    visibility: "public",
    assets: {
      manifestUrl: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8",
      thumbnailUrl:
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80",
      durationSeconds: 15,
      playbackUrls: [
        "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4"
      ]
    },
    stats: {
      views: 982344,
      likes: 88000,
      comments: 2910,
      shares: 11400,
      averageWatchTime: 12,
      ctr: 0.42
    },
    createdAt: "2026-04-04T09:00:00.000Z",
    publishedAt: "2026-04-04T09:15:00.000Z"
  },
  {
    id: "v_3",
    creatorId: "u_1",
    creator: {
      id: "u_1",
      handle: "aarya.codes",
      name: "Aarya Deshmukh",
      avatarUrl:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
      verified: true
    },
    kind: "short",
    title: "3 Metrics That Predict Retention",
    description: "Short-form analytics cheatsheet for creators.",
    tags: ["analytics", "creators", "shorts"],
    language: "en",
    visibility: "public",
    assets: {
      manifestUrl: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8",
      thumbnailUrl:
        "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80",
      durationSeconds: 32,
      playbackUrls: [
        "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"
      ]
    },
    stats: {
      views: 301124,
      likes: 22014,
      comments: 510,
      shares: 3412,
      averageWatchTime: 26,
      ctr: 0.36
    },
    createdAt: "2026-04-06T11:00:00.000Z",
    publishedAt: "2026-04-06T11:05:00.000Z"
  }
];

export const mockComments: Comment[] = [
  {
    id: "c_1",
    videoId: "v_1",
    user: {
      id: "u_2",
      handle: "streetframes",
      name: "Street Frames",
      avatarUrl:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80"
    },
    message: "The ranking section at minute 8 is gold.",
    likes: 98,
    createdAt: "2026-04-08T12:00:00.000Z"
  }
];
