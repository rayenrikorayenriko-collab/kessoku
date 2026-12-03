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
    ...(config.typography ?? {})
  };
  const safeColor = (value: string, fallback: string) => /^#[0-9a-fA-F]{6}$/.test(value) ? value : fallback;
  const shadow = (enabled: boolean, color: string, intensity: number, blur: number) => {
    const amount = Math.max(0, Math.min(100, Number(intensity) || 0));
    if (!enabled || amount === 0) return "none";
    const safe = safeColor(color, "#000000");
    return `0 1px 2px color-mix(in srgb, ${safe} ${amount}%, transparent), 0 3px ${blur}px color-mix(in srgb, ${safe} ${Math.round(amount * 0.65)}%, transparent)`;
  };

  return (
    <div className="site-readable relative min-h-screen" style={{
      "--site-strong": safeColor(typography.strongColor, "#171923"),
      "--site-muted": safeColor(typography.mutedColor, "#666B78"),
      "--site-strong-dark": safeColor(typography.strongColorDark, "#FFFFFF"),
      "--site-muted-dark": safeColor(typography.mutedColorDark, "#D1D5DB"),
      "--site-strong-shadow": shadow(typography.strongShadowEnabled, typography.strongShadowColor, typography.strongShadowIntensity, 12),
      "--site-muted-shadow": shadow(typography.mutedShadowEnabled, typography.mutedShadowColor, typography.mutedShadowIntensity, 9)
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
