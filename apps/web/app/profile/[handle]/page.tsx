import Image from "next/image";

import { getProfile } from "../../../lib/api";
import { compactNumber } from "../../../lib/format";

export default async function ProfilePage({ params }: { params: { handle: string } }) {
  const result = await getProfile(params.handle);
  const profile = result.data;

  if (!profile.user) {
    return (
      <div className="rounded-[2rem] border border-white/40 bg-white/85 p-8 text-ink/60 shadow-panel">
        {result.error ?? "No data"}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {result.error ? (
        <section className="rounded-[2rem] border border-rose-200 bg-rose-50 px-6 py-4 text-sm text-rose-700 shadow-panel">
          {result.error}
        </section>
      ) : null}

      <section className="rounded-[2rem] border border-white/40 bg-white/85 p-8 shadow-panel">
        <div className="flex flex-col gap-6 md:flex-row md:items-center">
          <Image
            src={profile.user.avatarUrl}
            alt={profile.user.name}
            width={110}
            height={110}
            className="rounded-full object-cover"
          />
          <div className="flex-1">
            <p className="text-sm uppercase tracking-[0.28em] text-ink/45">Creator profile</p>
            <h1 className="mt-2 text-5xl text-ink">{profile.user.name}</h1>
            <p className="mt-2 text-lg text-ink/60">@{profile.user.handle}</p>
            <p className="mt-4 max-w-3xl text-ink/70">{profile.user.bio}</p>
          </div>
          <div className="rounded-[1.5rem] bg-ink px-6 py-5 text-dune">
            <p className="text-sm uppercase tracking-[0.2em] text-dune/50">Subscribers</p>
            <p className="mt-3 text-4xl font-semibold">{compactNumber(profile.user.subscribers)}</p>
          </div>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {profile.videos.length === 0 ? (
          <div className="rounded-[2rem] border border-white/40 bg-white/85 p-6 text-ink/60 shadow-panel">
            No data
          </div>
        ) : (
          profile.videos.map((video) => (
            <article key={video.id} className="rounded-[2rem] border border-white/40 bg-white/85 p-5 shadow-panel">
              <div className="relative aspect-video overflow-hidden rounded-[1.5rem]">
                <Image src={video.assets.thumbnailUrl} alt={video.title} fill className="object-cover" />
              </div>
              <h2 className="mt-4 text-xl font-semibold text-ink">{video.title}</h2>
              <p className="mt-2 text-sm text-ink/60">{video.description}</p>
              <div className="mt-4 flex gap-3 text-sm text-ink/55">
                <span>{compactNumber(video.stats.views)} views</span>
                <span>{compactNumber(video.stats.likes)} likes</span>
              </div>
            </article>
          ))
        )}
      </section>
    </div>
  );
}
