"use client";

import Hls from "hls.js";
import { useEffect, useMemo, useRef, useState } from "react";

interface HlsPlayerProps {
  src: string;
  poster: string;
}

const speeds = [0.75, 1, 1.25, 1.5, 2];

export function HlsPlayer({ src, poster }: HlsPlayerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [speed, setSpeed] = useState(1);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const element = videoRef.current;

    if (!element) {
      return;
    }

    // Use hls.js in browsers without native HLS playback.
    if (element.canPlayType("application/vnd.apple.mpegurl")) {
      element.src = src;
      setIsReady(true);
      return;
    }

    if (Hls.isSupported()) {
      const hls = new Hls();
      hls.loadSource(src);
      hls.attachMedia(element);
      hls.on(Hls.Events.MANIFEST_PARSED, () => setIsReady(true));

      return () => hls.destroy();
    }
  }, [src]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = speed;
    }
  }, [speed]);

  const statusText = useMemo(() => (isReady ? "Adaptive HLS ready" : "Preparing stream"), [isReady]);

  return (
    <div className="overflow-hidden rounded-[2rem] border border-white/40 bg-black shadow-panel">
      <video
        ref={videoRef}
        poster={poster}
        controls
        playsInline
        className="aspect-video w-full bg-black"
      />
      <div className="flex flex-wrap items-center justify-between gap-4 bg-ink px-5 py-4 text-sm text-white">
        <p className="text-white/70">{statusText}</p>
        <div className="flex flex-wrap gap-2">
          {speeds.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setSpeed(option)}
              className={`rounded-full px-3 py-1 transition ${
                option === speed ? "bg-ember text-white" : "bg-white/10 text-white/70"
              }`}
            >
              {option}x
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
