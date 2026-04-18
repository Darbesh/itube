import type {
  Comment,
  DashboardMetrics,
  Notification,
  RecommendationResult,
  SearchResult,
  User,
  Video
} from "@itube/contracts";

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api";

export interface ApiResult<T> {
  data: T;
  error: string | null;
}

export interface ProfileResponse {
  user: User | null;
  videos: Video[];
  isSubscribed: boolean;
}

export const emptyDashboardMetrics: DashboardMetrics = {
  totalViews: 0,
  totalWatchHours: 0,
  totalEarnings: 0,
  subscriberGrowth: 0,
  revenueByDay: [],
  topVideos: []
};

const emptySearchResult: SearchResult = {
  videos: [],
  channels: [],
  trendingTags: []
};

const emptyProfile: ProfileResponse = {
  user: null,
  videos: [],
  isSubscribed: false
};

async function parseJson(response: Response) {
  const text = await response.text();

  if (!text) {
    return null;
  }

  try {
    return JSON.parse(text) as unknown;
  } catch {
    return null;
  }
}

async function fetchApi<T>(
  path: string,
  emptyData: T,
  init?: RequestInit
): Promise<ApiResult<T>> {
  try {
    const response = await fetch(`${apiUrl}${path}`, {
      cache: "no-store",
      ...init,
      headers: {
        Accept: "application/json",
        ...(init?.headers ?? {})
      }
    });

    const payload = await parseJson(response);

    if (!response.ok) {
      const error =
        typeof payload === "object" &&
        payload !== null &&
        "error" in payload &&
        typeof payload.error === "string"
          ? payload.error
          : `Request failed with status ${response.status}`;

      return {
        data: emptyData,
        error
      };
    }

    return {
      data: (payload as T | null) ?? emptyData,
      error: null
    };
  } catch {
    return {
      data: emptyData,
      error: "Unable to reach the API."
    };
  }
}

const createAuthHeaders = (token?: string) =>
  token
    ? {
        Authorization: `Bearer ${token}`
      }
    : undefined;

export const getHomeFeed = () =>
  fetchApi<RecommendationResult[]>("/feed/home?userId=u_1", []);

export const getShortsFeed = () =>
  fetchApi<RecommendationResult[]>("/feed/shorts?userId=u_1", []);

export const getVideo = (videoId: string) =>
  fetchApi<Video | null>(`/videos/${videoId}`, null);

export const getComments = (videoId: string) =>
  fetchApi<Comment[]>(`/comments/${videoId}`, []);

export const getProfile = (handle: string) =>
  fetchApi<ProfileResponse>(`/users/${handle}`, emptyProfile);

export const getDashboard = (token?: string) =>
  fetchApi<DashboardMetrics>("/dashboard/creator", emptyDashboardMetrics, {
    headers: createAuthHeaders(token)
  });

export const getTrendingVideos = () =>
  fetchApi<Video[]>("/videos/trending/list", []);

export const searchEverything = (query: string) =>
  fetchApi<SearchResult>(`/search?q=${encodeURIComponent(query)}`, emptySearchResult);

export const getNotifications = (token?: string) =>
  fetchApi<Notification[]>("/notifications", [], {
    headers: createAuthHeaders(token)
  });
