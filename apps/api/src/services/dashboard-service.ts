import { mockStore } from "../store/mock-store.js";

import type { DashboardMetrics } from "@itube/contracts";

export const getCreatorDashboard = (creatorId: string): DashboardMetrics => {
  const videos = mockStore.videos.filter((video) => video.creatorId === creatorId);

  return {
    totalViews: videos.reduce((total, video) => total + video.stats.views, 0),
    totalWatchHours: videos.reduce(
      (total, video) => total + (video.stats.averageWatchTime * video.stats.views) / 3600,
      0
    ),
    totalEarnings: videos.reduce(
      (total, video) => total + (video.stats.views / 1000) * 3.75,
      0
    ),
    subscriberGrowth: 12.4,
    revenueByDay: [
      { date: "2026-04-07", value: 124 },
      { date: "2026-04-08", value: 168 },
      { date: "2026-04-09", value: 221 },
      { date: "2026-04-10", value: 194 },
      { date: "2026-04-11", value: 243 }
    ],
    topVideos: videos.map((video) => ({
      id: video.id,
      title: video.title,
      views: video.stats.views,
      watchTimeHours: Number(
        ((video.stats.averageWatchTime * video.stats.views) / 3600).toFixed(1)
      ),
      revenue: Number(((video.stats.views / 1000) * 3.75).toFixed(2))
    }))
  };
};
