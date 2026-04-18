"use client";

import { useEffect, useState } from "react";

import { DashboardCard } from "../../components/dashboard-card";
import { emptyDashboardMetrics, getDashboard } from "../../lib/api";
import { getStoredToken } from "../../lib/auth";
import { compactNumber } from "../../lib/format";

export default function DashboardPage() {
  const [dashboard, setDashboard] = useState(emptyDashboardMetrics);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isActive = true;

    void (async () => {
      const token = getStoredToken();

      if (!token) {
        if (isActive) {
          setError("Log in to load dashboard data.");
          setIsLoading(false);
        }
        return;
      }

      const result = await getDashboard(token);

      if (!isActive) {
        return;
      }

      setDashboard(result.data);
      setError(result.error);
      setIsLoading(false);
    })();

    return () => {
      isActive = false;
    };
  }, []);

  const maxRevenue = Math.max(1, ...dashboard.revenueByDay.map((item) => item.value));

  return (
    <div className="space-y-8">
      <div className="max-w-3xl">
        <p className="text-sm uppercase tracking-[0.28em] text-ink/45">Creator studio</p>
        <h1 className="mt-3 text-5xl text-ink">Performance, payouts, and content momentum in one place.</h1>
      </div>

      {isLoading ? (
        <section className="rounded-[2rem] border border-white/40 bg-white/85 px-6 py-4 text-sm text-ink/60 shadow-panel">
          Loading dashboard...
        </section>
      ) : null}

      {error ? (
        <section className="rounded-[2rem] border border-rose-200 bg-rose-50 px-6 py-4 text-sm text-rose-700 shadow-panel">
          {error}
        </section>
      ) : null}

      {!isLoading && dashboard.topVideos.length === 0 && !error ? (
        <section className="rounded-[2rem] border border-white/40 bg-white/85 px-6 py-4 text-sm text-ink/60 shadow-panel">
          No data
        </section>
      ) : null}

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <DashboardCard label="Total views" value={compactNumber(dashboard.totalViews)} hint="Across videos and shorts" />
        <DashboardCard label="Watch hours" value={compactNumber(Math.round(dashboard.totalWatchHours))} hint="Weighted by average watch time" />
        <DashboardCard label="Estimated earnings" value={`$${dashboard.totalEarnings.toFixed(2)}`} hint="Ad-backed MVP estimate" />
        <DashboardCard label="Subscriber growth" value={`+${dashboard.subscriberGrowth}%`} hint="Last 28 days" />
      </section>

      <section className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <DashboardCard label="Revenue trend" value="Last 5 days" hint="Daily payout pacing">
          <div className="space-y-4">
            {dashboard.revenueByDay.length === 0 ? (
              <p className="text-sm text-ink/60">No data</p>
            ) : (
              dashboard.revenueByDay.map((point) => (
                <div key={point.date}>
                  <div className="mb-2 flex items-center justify-between text-sm text-ink/55">
                    <span>{point.date}</span>
                    <span>${point.value}</span>
                  </div>
                  <div className="h-3 rounded-full bg-ink/10">
                    <div
                      className="h-3 rounded-full bg-gradient-to-r from-ember to-orange-300"
                      style={{ width: `${(point.value / maxRevenue) * 100}%` }}
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        </DashboardCard>

        <DashboardCard label="Top content" value={`${dashboard.topVideos.length} videos`} hint="Best monetizing assets">
          <div className="space-y-4">
            {dashboard.topVideos.length === 0 ? (
              <p className="text-sm text-ink/60">No data</p>
            ) : (
              dashboard.topVideos.map((video) => (
                <div key={video.id} className="rounded-[1.5rem] bg-ink/5 p-4">
                  <p className="font-semibold text-ink">{video.title}</p>
                  <div className="mt-3 flex flex-wrap gap-3 text-sm text-ink/60">
                    <span>{compactNumber(video.views)} views</span>
                    <span>{compactNumber(Math.round(video.watchTimeHours))} watch hrs</span>
                    <span>${video.revenue}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </DashboardCard>
      </section>
    </div>
  );
}
