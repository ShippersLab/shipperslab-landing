"use client";

import { useEffect, useRef, useState } from "react";

import { useI18n } from "@/i18n/provider";

type AutoplayVideoProps = {
  sources: { src: string; type: string }[];
  poster: string;
  label: string;
  className?: string;
};

const CONTROL_CLASS =
  "flex h-9 pointer-coarse:h-11 items-center gap-2 rounded-full bg-paper px-4 text-sm font-medium text-ink transition-colors duration-300 ease-out hover:bg-border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

export function AutoplayVideo({ sources, poster, label, className }: AutoplayVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);
  const pausedByUser = useRef(false);
  const { messages } = useI18n();

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !pausedByUser.current) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggleMute = () => {
    const video = ref.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
    if (!video.muted && !pausedByUser.current) video.play().catch(() => {});
  };

  const togglePlayback = () => {
    const video = ref.current;
    if (!video) return;
    pausedByUser.current = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <>
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        poster={poster}
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className={className}
      >
        {sources.map((source) => (
          <source key={source.src} src={source.src} type={source.type} />
        ))}
      </video>
      <div className="absolute right-4 bottom-4 flex gap-2 max-sm:right-2 max-sm:bottom-2">
        <button type="button" onClick={togglePlayback} className={CONTROL_CLASS}>
          {playing ? messages.common.pauseVideo : messages.common.playVideo}
        </button>
        <button type="button" onClick={toggleMute} className={CONTROL_CLASS}>
          {muted ? messages.common.unmuteVideo : messages.common.muteVideo}
        </button>
      </div>
    </>
  );
}
