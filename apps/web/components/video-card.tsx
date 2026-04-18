import Image from "next/image";
import Link from "next/link";

import type { RecommendationResult } from "@itube/contracts";

import { compactNumber, formatDuration } from "../lib/format";

export function VideoCard({ item }: { item: RecommendationResult }) {
  return (
    <Link
      href={`/watch/${item.video.id}`}
      className="group overflow-hidden rounded-[2rem] border border-white/40 bg-white/80 shadow-panel transition hover:-translate-y-1"
    >
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={item.video.assets.thumbnailUrl}
          alt={item.video.title}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute bottom-4 right-4 rounded-full bg-ink/85 px-3 py-1 text-xs text-white">
          {formatDuration(item.video.assets.durationSeconds)}
        </span>
      </div>
      <div className="space-y-4 p-5">
        <div className="space-y-2">
          <div className="inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-amber-700">
            Score {item.score.toFixed(2)}
          </div>
          <h3 className="text-xl font-semibold text-ink">{item.video.title}</h3>
          <p className="line-clamp-2 text-sm text-ink/65">{item.video.description}</p>
        </div>

        <div className="flex items-center justify-between text-sm text-ink/60">
          <div>
            <p className="font-medium text-ink">{item.video.creator.name}</p>
            <p>@{item.video.creator.handle}</p>
          </div>
          <div className="text-right">
            <p>{compactNumber(item.video.stats.views)} views</p>
            <p>{compactNumber(item.video.stats.likes)} likes</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {item.reasons.map((reason) => (
            <span
              key={reason}
              className="rounded-full border border-ink/10 bg-ink/5 px-3 py-1 text-xs text-ink/70"
            >
              {reason}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
