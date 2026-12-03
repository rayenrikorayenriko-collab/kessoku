"use client";

import { useEffect, useRef } from "react";
import { useConfig } from "@/components/providers/ConfigProvider";

/** One persistent audio element; playback is attempted only after visitor input. */
export function BackgroundMusic() {
  const { config } = useConfig();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const interacted = useRef(false);
  const music = config.music;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = Math.max(0, Math.min(1, music?.volume ?? 0.35));
    audio.loop = true;
    if (!music?.enabled || !music.url) {
      audio.pause();
      return;
    }
    if (audio.src !== music.url) {
      audio.src = music.url;
      audio.load();
    }
    if (interacted.current) void audio.play().catch(() => undefined);
  }, [music?.enabled, music?.url, music?.volume]);

  useEffect(() => {
    const start = () => {
      if (interacted.current) return;
      interacted.current = true;
      const audio = audioRef.current;
      if (music?.enabled && music.url && audio) void audio.play().catch(() => undefined);
    };
    window.addEventListener("pointerdown", start, { once: true, passive: true });
    window.addEventListener("keydown", start, { once: true });
    window.addEventListener("touchstart", start, { once: true, passive: true });
    return () => {
      window.removeEventListener("pointerdown", start);
      window.removeEventListener("keydown", start);
      window.removeEventListener("touchstart", start);
    };
  }, [music?.enabled, music?.url]);

  return <audio ref={audioRef} preload="none" aria-hidden="true" />;
}
