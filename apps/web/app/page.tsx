import Link from "next/link";

import { NotificationTray } from "../components/notification-tray";
import { VideoCard } from "../components/video-card";
import { getHomeFeed, getTrendingVideos } from "../lib/api";
import { compactNumber } from "../lib/format";

export default async function HomePage() {
  const [feedResult, trendingResult] = await Promise.all([getHomeFeed(), getTrendingVideos()]);
  const feed = feedResult.data;
  const trending = trendingResult.data;
  const pageError = feedResult.error ?? trendingResult.error;

  return (
    <div className="space-y-10">
      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[2rem] border border-white/40 bg-ink px-8 py-10 text-dune shadow-panel">
          <p className="text-sm uppercase tracking-[0.28em] text-dune/50">Hybrid recommendations</p>
          <h1 className="mt-4 max-w-2xl text-5xl leading-tight">
            Long-form discovery meets a swipe-first shorts engine.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-dune/70">
            iTube blends collaborative filtering, content similarity, watch time, CTR, and engagement
            into a Redis-accelerated ranking layer.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/shorts" className="rounded-full bg-ember px-5 py-3 font-semibold text-white">
              Open Shorts Feed
            </Link>
            <Link href="/upload" className="rounded-full bg-white/10 px-5 py-3 font-semibold text-white">
              Test Upload Flow
            </Link>
          </div>
        </div>

        <aside className="rounded-[2rem] border border-white/40 bg-white/85 p-8 shadow-panel">
          <p className="text-sm uppercase tracking-[0.2em] text-ink/50">Realtime ranking inputs</p>
          <div className="mt-6 space-y-4">
            {[
              ["Watch time", "40%"],
              ["CTR", "20%"],
              ["Engagement", "30%"],
              ["Freshness", "10%"]
            ].map(([label, value]) => (
              <div key={label} className="flex items-center justify-between rounded-2xl bg-ink/5 px-4 py-3">
                <span className="text-ink/70">{label}</span>
                <span className="font-semibold text-ink">{value}</span>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-ink/60">
            Shorts receive additional skip-rate penalties and rewatch boosts before the final sort.
          </p>
        </aside>
      </section>

      {pageError ? (
        <section className="rounded-[2rem] border border-rose-200 bg-rose-50 px-6 py-4 text-sm text-rose-700 shadow-panel">
          {pageError}
        </section>
      ) : null}

      <section className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="grid gap-6 md:grid-cols-2">
          {feed.length === 0 ? (
            <div className="rounded-[2rem] border border-white/40 bg-white/85 p-6 text-ink/60 shadow-panel">
              No data
            </div>
          ) : (
            feed.map((item) => <VideoCard key={item.video.id} item={item} />)
          )}
        </div>

        <div className="space-y-6">
          <aside className="rounded-[2rem] border border-white/40 bg-white/85 p-6 shadow-panel">
            <p className="text-sm uppercase tracking-[0.2em] text-ink/50">Trending now</p>
            <div className="mt-5 space-y-4">
              {trending.length === 0 ? (
                <p className="text-sm text-ink/60">No data</p>
              ) : (
                trending.slice(0, 5).map((video, index) => (
                  <Link
                    key={video.id}
                    href={`/watch/${video.id}`}
                    className="flex items-center justify-between rounded-2xl bg-ink/5 px-4 py-3 transition hover:bg-ink/10"
                  >
                    <div>
                      <p className="text-sm text-ink/45">#{index + 1}</p>
                      <p className="font-semibold text-ink">{video.title}</p>
                    </div>
                    <span className="text-sm text-ink/60">{compactNumber(video.stats.views)} views</span>
                  </Link>
                ))
              )}
            </div>
          </aside>
          <NotificationTray />
        </div>
      </section>
    </div>
  );
}
