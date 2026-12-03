"use client";

import { useEffect, useMemo } from "react";
import { useConfig } from "@/components/providers/ConfigProvider";
import { usePrefs } from "@/components/providers/PrefsProvider";
import { useMediaQuery } from "@/lib/hooks";
import type { BackgroundPreset } from "@/lib/types";

/**
 * Fixed page background. Solid colour, image or video — never a decorative
 * colour gradient. On phones a soft transparency mask fades the bottom into
 * white so the content always stays readable.
 */
export function BackgroundLayer() {
  const { config } = useConfig();
  const { backgroundId } = usePrefs();
  const isMobile = useMediaQuery("(max-width: 640px)");

  const active = useMemo(() => {
    const bg = config.background;
    if (backgroundId !== "default") {
      const preset = bg.presets?.find(
        (item: BackgroundPreset) => item.id === backgroundId
      );
      if (preset) return preset;
    }
    return {
      id: "default",
      label: "Default",
      type: bg.type,
      color: bg.color,
      desktopUrl: bg.desktopUrl,
      mobileUrl: bg.mobileUrl
    };
  }, [config.background, backgroundId]);

  const source =
    isMobile && active.mobileUrl ? active.mobileUrl : active.desktopUrl;
  const veil = config.background.overlayOpacity;
  const blur = Math.min(20, Math.max(0, config.background.blurPx ?? 0));
  const brightness = Math.min(150, Math.max(50, config.background.brightnessPercent ?? 100));

  // Estimate the visible background luminance and switch text shadows/gradient automatically.
  useEffect(() => {
    const root = document.documentElement;
    const fallback = () => {
      const hex = (active.color || "#ffffff").replace("#", "");
      const valid = /^[0-9a-fA-F]{6}$/.test(hex);
      const rgb = valid ? [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16)) : [255, 255, 255];
      const luma = (0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]) * (brightness / 100) * (1 - veil * 0.45);
      root.dataset.bgTone = luma < 140 ? "dark" : "light";
    };
    fallback();
    if (!source || active.type === "plain") return;
    const sample = (media: HTMLImageElement | HTMLVideoElement) => {
      try {
        const canvas = document.createElement("canvas"); canvas.width = 24; canvas.height = 24;
        const ctx = canvas.getContext("2d", { willReadFrequently: true }); if (!ctx) return;
        ctx.drawImage(media, 0, 0, 24, 24); const pixels = ctx.getImageData(0, 0, 24, 24).data;
        let total = 0, count = 0;
        for (let i = 0; i < pixels.length; i += 16) { total += 0.2126 * pixels[i] + 0.7152 * pixels[i + 1] + 0.0722 * pixels[i + 2]; count++; }
        const luma = (total / Math.max(1, count)) * (brightness / 100) * (1 - veil * 0.45);
        root.dataset.bgTone = luma < 140 ? "dark" : "light";
      } catch { /* Cross-origin media: keep the safe color-based estimate. */ }
    };
    if (active.type === "image") {
      const img = new Image(); img.crossOrigin = "anonymous"; img.onload = () => sample(img); img.src = source;
      return () => { img.onload = null; };
    }
    const video = document.querySelector<HTMLVideoElement>("[data-site-background-video]");
    if (video) { const timer = window.setInterval(() => { if (video.readyState >= 2) sample(video); }, 1800); return () => window.clearInterval(timer); }
  }, [source, active.type, active.color, brightness, veil]);

  const maskStyle = config.background.fadeBottom
    ? {
        WebkitMaskImage:
          "linear-gradient(to bottom, #000 0%, #000 62%, transparent 100%)",
        maskImage:
          "linear-gradient(to bottom, #000 0%, #000 62%, transparent 100%)"
      }
    : undefined;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden [transform:translateZ(0)]"
      style={{ backgroundColor: active.color || "#ffffff" }}
    >
      {active.type !== "plain" && source ? (
        active.type === "video" ? (
          <video
            key={source}
            data-site-background-video
            src={source}
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 h-full w-full object-cover"
            style={{ ...maskStyle, filter: `blur(${blur}px) brightness(${brightness}%)`, transform: blur ? "scale(1.16)" : "translateZ(0)", willChange: "filter, transform" }}
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={source}
            src={source}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
            style={{ ...maskStyle, filter: `blur(${blur}px) brightness(${brightness}%)`, transform: blur ? "scale(1.16)" : "translateZ(0)", willChange: "filter, transform" }}
          />
        )
      ) : null}

      {active.type !== "plain" && source ? (
        <div
          className="absolute inset-0"
          style={{ backgroundColor: `rgba(255,255,255,${veil})` }}
        />
      ) : null}
      <div className="site-contrast-gradient absolute inset-0" />
    </div>
  );
}
