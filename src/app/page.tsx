"use client";

import { useState } from "react";
import { useConfig } from "@/components/providers/ConfigProvider";
import { usePrefs } from "@/components/providers/PrefsProvider";
import { BackgroundLayer } from "@/components/site/BackgroundLayer";
import { BackgroundMusic } from "@/components/site/BackgroundMusic";
import { TopNav } from "@/components/site/TopNav";
import { Hero } from "@/components/site/Hero";
import { ProfileSection } from "@/components/site/ProfileSection";
import { AboutSection } from "@/components/site/AboutSection";
import { NecklaceSection } from "@/components/site/NecklaceSection";
import { InternshipSection } from "@/components/site/InternshipSection";
import { CertificationSection } from "@/components/site/CertificationSection";
import { HashtagSection } from "@/components/site/HashtagSection";
import { RegistrationSection } from "@/components/site/RegistrationSection";
import { Footer } from "@/components/site/Footer";
import { SettingsPanel } from "@/components/site/SettingsPanel";
import { useScrollReveal } from "@/lib/hooks";

export default function HomePage() {
  const { config, ready } = useConfig();
  const { animations } = usePrefs();
  const [settingsOpen, setSettingsOpen] = useState(false);

  const revealEnabled = config.animation.enabled && animations;
  useScrollReveal(revealEnabled, [config, animations, ready]);

  const typography = {
    strongColor: "#171923", mutedColor: "#666B78", strongColorDark: "#FFFFFF", mutedColorDark: "#D1D5DB",
    strongShadowEnabled: true, strongShadowColor: "#000000", strongShadowIntensity: 42,
    mutedShadowEnabled: true, mutedShadowColor: "#000000", mutedShadowIntensity: 32,
    navShadowEnabled: true, navShadowColor: "#000000", navShadowIntensity: 24, navShadowBlur: 8, navShadowSpread: 0, navShadowDensity: 2, navShadowX: 0, navShadowY: 2,
    backgroundShadowEnabled: true, backgroundShadowColor: "#000000", backgroundShadowIntensity: 32, backgroundShadowBlur: 10, backgroundShadowSpread: 0, backgroundShadowDensity: 2, backgroundShadowX: 0, backgroundShadowY: 2,
    ...(config.typography ?? {})
  };
  const safeColor = (value: string, fallback: string) => /^#[0-9a-fA-F]{6}$/.test(value) ? value : fallback;
  const shadow = (enabled: boolean, color: string, intensity: number, blur: number) => {
    const amount = Math.max(0, Math.min(100, Number(intensity) || 0));
    if (!enabled || amount === 0) return "none";
    const safe = safeColor(color, "#000000");
    return `0 1px 2px color-mix(in srgb, ${safe} ${amount}%, transparent), 0 3px ${blur}px color-mix(in srgb, ${safe} ${Math.round(amount * 0.65)}%, transparent)`;
  };
  // text-shadow has no native spread-radius argument (unlike box-shadow).
  // Simulate spread with a ring of soft text-shadows so the admin control
  // produces a valid, visible CSS value in Chromium, Firefox, and Safari.
  const detailedShadow = (enabled: boolean, color: string, intensity: number, blur: number, spread: number, density: number, x: number, y: number) => {
    const amount = Math.max(0, Math.min(100, Number(intensity) || 0));
    if (!enabled || amount === 0) return "none";
    const safe = safeColor(color, "#000000");
    const rgba = `color-mix(in srgb, ${safe} ${amount}%, transparent)`;
    const safeBlur = Math.max(0, Math.min(40, Number(blur) || 0));
    const safeSpread = Math.max(0, Math.min(20, Number(spread) || 0));
    const dx = Number(x) || 0;
    const dy = Number(y) || 0;
    const rings = Math.max(1, Math.min(5, Math.round(Number(density) || 1)));
    const shadows: string[] = [`${dx}px ${dy}px ${safeBlur}px ${rgba}`];
    if (safeSpread > 0) {
      for (let ring = 1; ring <= rings; ring++) {
        const radius = safeSpread * ring / rings;
        const alpha = Math.max(8, Math.round(amount * (1 - ring / (rings + 1))));
        const ringColor = `color-mix(in srgb, ${safe} ${alpha}%, transparent)`;
        for (let angle = 0; angle < 360; angle += 45) {
          const radians = angle * Math.PI / 180;
          shadows.push(`${dx + Math.cos(radians) * radius}px ${dy + Math.sin(radians) * radius}px ${safeBlur}px ${ringColor}`);
        }
      }
    }
    return shadows.join(", ");
  };

  return (
    <div className="site-readable relative min-h-screen" style={{
      "--site-strong": safeColor(typography.strongColor, "#171923"),
      "--site-muted": safeColor(typography.mutedColor, "#666B78"),
      "--site-strong-dark": safeColor(typography.strongColorDark, "#FFFFFF"),
      "--site-muted-dark": safeColor(typography.mutedColorDark, "#D1D5DB"),
      "--site-strong-shadow": shadow(typography.strongShadowEnabled, typography.strongShadowColor, typography.strongShadowIntensity, 12),
      "--site-muted-shadow": shadow(typography.mutedShadowEnabled, typography.mutedShadowColor, typography.mutedShadowIntensity, 9),
      "--site-base-strong-shadow": shadow(typography.strongShadowEnabled, typography.strongShadowColor, typography.strongShadowIntensity, 12),
      "--site-base-muted-shadow": shadow(typography.mutedShadowEnabled, typography.mutedShadowColor, typography.mutedShadowIntensity, 9),
      "--site-nav-shadow": detailedShadow(typography.navShadowEnabled ?? true, typography.navShadowColor ?? "#000000", typography.navShadowIntensity ?? 24, typography.navShadowBlur ?? 8, typography.navShadowSpread ?? 0, typography.navShadowDensity ?? 2, typography.navShadowX ?? 0, typography.navShadowY ?? 2),
      "--site-bg-shadow": detailedShadow(typography.backgroundShadowEnabled ?? true, typography.backgroundShadowColor ?? "#000000", typography.backgroundShadowIntensity ?? 32, typography.backgroundShadowBlur ?? 10, typography.backgroundShadowSpread ?? 0, typography.backgroundShadowDensity ?? 2, typography.backgroundShadowX ?? 0, typography.backgroundShadowY ?? 2)
    } as React.CSSProperties}>
      <BackgroundLayer />
      <BackgroundMusic />

      <TopNav onOpenSettings={() => setSettingsOpen(true)} />

      <main className="relative">
        <Hero />
        <ProfileSection />
        <AboutSection />
        <NecklaceSection />
        <InternshipSection />
        <CertificationSection />
        <HashtagSection />
        <RegistrationSection />
      </main>

      <Footer onOpenSettings={() => setSettingsOpen(true)} />

      <SettingsPanel
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
      />
    </div>
  );
}
