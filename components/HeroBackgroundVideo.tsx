"use client";

import { useEffect, useId, useRef } from "react";
import { useReducedMotion } from "framer-motion";

const YOUTUBE_ID = "RzizBAEPfl4";
const START_SECONDS = 100; // 1:40
const END_SECONDS = 144; // 2:24

const EMBED_SRC = `https://www.youtube.com/embed/${YOUTUBE_ID}?autoplay=1&mute=1&controls=0&start=${START_SECONDS}&end=${END_SECONDS}&playsinline=1&rel=0&modestbranding=1&iv_load_policy=3&disablekb=1&fs=0&cc_load_policy=0&enablejsapi=1`;

declare global {
  interface Window {
    YT?: {
      Player: new (
        elementId: string,
        options: {
          events?: {
            onReady?: (event: { target: YtPlayer }) => void;
            onStateChange?: (event: { data: number; target: YtPlayer }) => void;
          };
        },
      ) => YtPlayer;
      PlayerState: {
        ENDED: number;
        PLAYING: number;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

type YtPlayer = {
  playVideo: () => void;
  mute: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  getCurrentTime: () => number;
  destroy: () => void;
};

function loadYouTubeApi() {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.YT?.Player) return Promise.resolve();

  return new Promise<void>((resolve) => {
    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previous?.();
      resolve();
    };

    if (!document.getElementById("youtube-iframe-api")) {
      const script = document.createElement("script");
      script.id = "youtube-iframe-api";
      script.src = "https://www.youtube.com/iframe_api";
      document.head.appendChild(script);
    }
  });
}

type Props = {
  className?: string;
};

export default function HeroBackgroundVideo({ className = "" }: Props) {
  const reduceMotion = useReducedMotion();
  const reactId = useId().replace(/:/g, "");
  const playerId = `hero-yt-${reactId}`;
  const playerRef = useRef<YtPlayer | null>(null);

  useEffect(() => {
    if (reduceMotion) return;

    let cancelled = false;
    let watchId: number | undefined;

    const restartClip = (player: YtPlayer) => {
      player.mute();
      player.seekTo(START_SECONDS, true);
      player.playVideo();
    };

    loadYouTubeApi().then(() => {
      if (cancelled || !window.YT?.Player) return;

      playerRef.current = new window.YT.Player(playerId, {
        events: {
          onReady: (event) => {
            restartClip(event.target);
            watchId = window.setInterval(() => {
              const player = playerRef.current;
              if (!player) return;
              try {
                if (player.getCurrentTime() >= END_SECONDS - 0.2) {
                  restartClip(player);
                }
              } catch {
                // ignore
              }
            }, 200);
          },
          onStateChange: (event) => {
            if (event.data === window.YT?.PlayerState.ENDED) {
              restartClip(event.target);
            }
          },
        },
      });
    });

    return () => {
      cancelled = true;
      if (watchId !== undefined) window.clearInterval(watchId);
      playerRef.current?.destroy();
      playerRef.current = null;
    };
  }, [playerId, reduceMotion]);

  if (reduceMotion) return null;

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div className="absolute left-1/2 top-1/2 h-[56.25vw] min-h-full w-[177.78vh] min-w-full -translate-x-1/2 -translate-y-1/2">
        <iframe
          id={playerId}
          title="Shiki hero background"
          src={EMBED_SRC}
          allow="autoplay; encrypted-media; picture-in-picture"
          className="h-full w-full border-0"
        />
      </div>
    </div>
  );
}
