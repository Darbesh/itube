"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

import type { RecommendationResult } from "@itube/contracts";

interface ShortsPlayerProps {
  items: RecommendationResult[];
}

export function ShortsPlayer({ items }: ShortsPlayerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = containerRef.current;

    if (!root) {
      return;
    }

    const videos = Array.from(root.querySelectorAll("video"));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const element = entry.target as HTMLVideoElement;
          if (entry.isIntersecting) {
            element.play().catch(() => undefined);
          } else {
            element.pause();
          }
        }
      },
      { threshold: 0.75 }
    );

    videos.forEach((video) => observer.observe(video));

    return () => observer.disconnect();
  }, [items]);

  return (
    <div
      ref={containerRef}
      className="h-[calc(100vh-7rem)] snap-y snap-mandatory overflow-y-auto rounded-[2rem] border border-white/40 bg-white/60 shadow-panel"
    >
      {items.map((item) => (
        <section
          key={item.video.id}
          className="relative flex h-[calc(100vh-7rem)] snap-start items-end overflow-hidden"
        >
          <Image
            src={item.video.assets.thumbnailUrl}
            alt={item.video.title}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/80" />
          <video
            muted
            loop
            playsInline
            controls
            poster={item.video.assets.thumbnailUrl}
            className="absolute inset-0 h-full w-full object-cover"
          >
            <source src={item.video.assets.playbackUrls[0] ?? item.video.assets.manifestUrl} />
          </video>

          <div className="relative z-10 grid w-full gap-6 p-6 text-white md:grid-cols-[1fr_auto]">
            <div className="max-w-lg space-y-3">
              <div className="inline-flex rounded-full bg-white/15 px-3 py-1 text-xs uppercase tracking-[0.2em]">
                Short score {item.score.toFixed(2)}
              </div>
              <h2 className="text-4xl font-semibold">{item.video.title}</h2>
              <p className="text-white/80">{item.video.description}</p>
              <div className="flex flex-wrap gap-2">
                {item.reasons.map((reason) => (
                  <span key={reason} className="rounded-full bg-white/15 px-3 py-1 text-xs">
                    {reason}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col items-start gap-3 md:items-end">
              <span className="rounded-full bg-black/35 px-4 py-2 text-sm">
                @{item.video.creator.handle}
              </span>
              <span className="rounded-full bg-black/35 px-4 py-2 text-sm">
                {item.video.stats.likes.toLocaleString()} likes
              </span>
              <span className="rounded-full bg-black/35 px-4 py-2 text-sm">
                Skip-aware ranking active
              </span>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
