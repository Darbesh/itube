import Link from "next/link";

import { searchEverything } from "../../lib/api";

export default async function SearchPage({
  searchParams
}: {
  searchParams: { q?: string };
}) {
  const query = searchParams.q ?? "creator";
  const result = await searchEverything(query);
  const results = result.data;

  return (
    <div className="space-y-8">
      <section className="rounded-[2rem] border border-white/40 bg-white/85 p-8 shadow-panel">
        <p className="text-sm uppercase tracking-[0.28em] text-ink/45">Search</p>
        <h1 className="mt-3 text-5xl text-ink">Find videos, creators, and trending topics.</h1>
        <form className="mt-6 flex flex-col gap-3 md:flex-row">
          <input
            name="q"
            defaultValue={query}
            placeholder="Search videos, creators, tags"
            className="flex-1 rounded-2xl border border-ink/10 bg-white px-5 py-4"
          />
          <button type="submit" className="rounded-2xl bg-ink px-6 py-4 font-semibold text-dune">
            Search
          </button>
        </form>
      </section>

      {result.error ? (
        <section className="rounded-[2rem] border border-rose-200 bg-rose-50 px-6 py-4 text-sm text-rose-700 shadow-panel">
          {result.error}
        </section>
      ) : null}

      <section className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          {results.videos.length === 0 ? (
            <div className="rounded-[2rem] border border-white/40 bg-white/85 p-6 text-ink/60 shadow-panel">
              No data
            </div>
          ) : (
            results.videos.map((video) => (
              <Link
                key={video.id}
                href={`/watch/${video.id}`}
                className="block rounded-[2rem] border border-white/40 bg-white/85 p-6 shadow-panel"
              >
                <h2 className="text-2xl font-semibold text-ink">{video.title}</h2>
                <p className="mt-2 text-sm text-ink/60">{video.description}</p>
                <p className="mt-4 text-sm text-ink/45">{video.tags.join(" • ")}</p>
              </Link>
            ))
          )}
        </div>

        <aside className="space-y-6">
          <div className="rounded-[2rem] border border-white/40 bg-white/85 p-6 shadow-panel">
            <p className="text-sm uppercase tracking-[0.2em] text-ink/45">Channels</p>
            <div className="mt-4 space-y-3">
              {results.channels.length === 0 ? (
                <p className="text-sm text-ink/60">No data</p>
              ) : (
                results.channels.map((channel) => (
                  <Link
                    key={channel.id}
                    href={`/profile/${channel.handle}`}
                    className="block rounded-[1.5rem] bg-ink/5 px-4 py-3 text-ink"
                  >
                    <p className="font-semibold">{channel.name}</p>
                    <p className="text-sm text-ink/55">@{channel.handle}</p>
                  </Link>
                ))
              )}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/40 bg-white/85 p-6 shadow-panel">
            <p className="text-sm uppercase tracking-[0.2em] text-ink/45">Trending tags</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {results.trendingTags.length === 0 ? (
                <p className="text-sm text-ink/60">No data</p>
              ) : (
                results.trendingTags.map((tag) => (
                  <span key={tag} className="rounded-full bg-ink/5 px-3 py-2 text-sm text-ink/65">
                    #{tag}
                  </span>
                ))
              )}
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}
