import { ShortsPlayer } from "../../components/shorts-player";
import { getShortsFeed } from "../../lib/api";

export default async function ShortsPage() {
  const result = await getShortsFeed();
  const feed = result.data;

  return (
    <div className="space-y-6">
      <div className="max-w-3xl">
        <p className="text-sm uppercase tracking-[0.28em] text-ink/45">Swipe feed</p>
        <h1 className="mt-3 text-5xl text-ink">Shorts ranked for completion, skips, and rewatch loops.</h1>
      </div>
      {result.error ? (
        <div className="rounded-[2rem] border border-rose-200 bg-rose-50 px-6 py-4 text-sm text-rose-700 shadow-panel">
          {result.error}
        </div>
      ) : null}
      {feed.length === 0 ? (
        <div className="rounded-[2rem] border border-white/40 bg-white/85 p-6 text-ink/60 shadow-panel">
          No data
        </div>
      ) : (
        <ShortsPlayer items={feed} />
      )}
    </div>
  );
}
