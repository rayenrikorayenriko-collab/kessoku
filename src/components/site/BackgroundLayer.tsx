"use client";

import { useMemo } from "react";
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
  const { backgroundId, blurPx, brightnessPercent } = usePrefs();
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
  const blur = Math.min(20, Math.max(0, blurPx ?? config.background.blurPx ?? 0));
  const brightness = Math.min(150, Math.max(50, brightnessPercent ?? config.background.brightnessPercent ?? 100));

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
    </div>
  );
}
