import Image from "next/image";
import Link from "next/link";

import { HlsPlayer } from "../../../components/hls-player";
import { getComments, getHomeFeed, getVideo } from "../../../lib/api";
import { compactNumber } from "../../../lib/format";

export default async function WatchPage({ params }: { params: { id: string } }) {
  const videoResult = await getVideo(params.id);
  const video = videoResult.data;

  if (!video) {
    return (
      <div className="rounded-[2rem] border border-white/40 bg-white/85 p-8 text-ink/60 shadow-panel">
        {videoResult.error ?? "No data"}
      </div>
    );
  }

  const [commentsResult, relatedResult] = await Promise.all([getComments(video.id), getHomeFeed()]);
  const comments = commentsResult.data;
  const related = relatedResult.data;

  return (
    <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_360px]">
      <div className="space-y-6">
        {videoResult.error || commentsResult.error || relatedResult.error ? (
          <section className="rounded-[2rem] border border-rose-200 bg-rose-50 px-6 py-4 text-sm text-rose-700 shadow-panel">
            {videoResult.error ?? commentsResult.error ?? relatedResult.error}
          </section>
        ) : null}

        <HlsPlayer src={video.assets.manifestUrl} poster={video.assets.thumbnailUrl} />

        <section className="rounded-[2rem] border border-white/40 bg-white/85 p-6 shadow-panel">
          <p className="text-sm uppercase tracking-[0.2em] text-ink/45">Now playing</p>
          <h1 className="mt-3 text-4xl text-ink">{video.title}</h1>
          <p className="mt-4 max-w-4xl text-ink/65">{video.description}</p>

          <div className="mt-6 flex flex-wrap gap-3">
            {[
              `${compactNumber(video.stats.views)} views`,
              `${compactNumber(video.stats.likes)} likes`,
              `${compactNumber(video.stats.comments)} comments`,
              `${compactNumber(video.stats.shares)} shares`,
              `CTR ${(video.stats.ctr * 100).toFixed(1)}%`
            ].map((label) => (
              <span key={label} className="rounded-full bg-ink/5 px-4 py-2 text-sm text-ink/70">
                {label}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {["Like", "Share", "Save", "Add to watch history"].map((action) => (
              <button
                key={action}
                type="button"
                className="rounded-full border border-ink/10 bg-white px-4 py-3 text-sm font-medium text-ink transition hover:bg-ink hover:text-dune"
              >
                {action}
              </button>
            ))}
          </div>

          <div className="mt-6 flex items-center gap-4 rounded-[1.5rem] bg-ink/5 p-4">
            <Image
              src={video.creator.avatarUrl}
              alt={video.creator.name}
              width={56}
              height={56}
              className="rounded-full object-cover"
            />
            <div className="flex-1">
              <Link href={`/profile/${video.creator.handle}`} className="text-lg font-semibold text-ink">
                {video.creator.name}
              </Link>
              <p className="text-sm text-ink/60">@{video.creator.handle}</p>
            </div>
            <button type="button" className="rounded-full bg-ember px-5 py-3 font-semibold text-white">
              Subscribe
            </button>
          </div>
        </section>

        <section className="rounded-[2rem] border border-white/40 bg-white/85 p-6 shadow-panel">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-ink/45">Monetization</p>
              <h2 className="mt-2 text-2xl text-ink">VAST / VPAID ad hooks</h2>
            </div>
            <span className="rounded-full bg-amber-100 px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-amber-700">
              Demo wired
            </span>
          </div>
          <p className="mt-4 text-sm text-ink/65">
            This player is ready to attach a Video.js ad layer such as `videojs-contrib-ads` plus a VAST
            plugin. The API already exposes pre-roll and mid-roll tag endpoints.
          </p>
        </section>

        <section className="rounded-[2rem] border border-white/40 bg-white/85 p-6 shadow-panel">
          <h2 className="text-2xl text-ink">Comments</h2>
          <div className="mt-6 space-y-4">
            {comments.length === 0 ? (
              <p className="text-sm text-ink/60">No data</p>
            ) : (
              comments.map((comment) => (
                <article key={comment.id} className="rounded-[1.5rem] bg-ink/5 p-4">
                  <div className="flex items-center gap-3">
                    <Image
                      src={comment.user.avatarUrl}
                      alt={comment.user.name}
                      width={42}
                      height={42}
                      className="rounded-full object-cover"
                    />
                    <div>
                      <p className="font-semibold text-ink">{comment.user.name}</p>
                      <p className="text-sm text-ink/55">@{comment.user.handle}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-ink/70">{comment.message}</p>
                </article>
              ))
            )}
          </div>
        </section>
      </div>

      <aside className="space-y-4">
        {related.length === 0 ? (
          <div className="rounded-[2rem] border border-white/40 bg-white/85 p-6 text-ink/60 shadow-panel">
            No data
          </div>
        ) : (
          related.map((item) => (
            <Link
              key={item.video.id}
              href={`/watch/${item.video.id}`}
              className="grid gap-4 rounded-[2rem] border border-white/40 bg-white/85 p-4 shadow-panel transition hover:-translate-y-1"
            >
              <div className="relative aspect-video overflow-hidden rounded-[1.5rem]">
                <Image src={item.video.assets.thumbnailUrl} alt={item.video.title} fill className="object-cover" />
              </div>
              <div>
                <h3 className="font-semibold text-ink">{item.video.title}</h3>
                <p className="mt-2 text-sm text-ink/60">{item.reasons.join(" • ")}</p>
              </div>
            </Link>
          ))
        )}
      </aside>
    </div>
  );
}
